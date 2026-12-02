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
  <tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>total</th></tr>
  ${M.TO.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map((o, j) => `<td>${o}${withE ? ` (${M.TE[i][j].toFixed(1)})` : ''}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>total</th>${M.COLT.map(t => `<td>${t}</td>`).join('')}<td>${M.NT}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Uji khi-kuadrat", sub: "frekuensi terhadap harapan",
    body: `
      <p class="lede">Uji khi-kuadrat menanyakan apakah frekuensi dalam kategori terlalu jauh dari yang diprediksi oleh suatu hipotesis untuk dianggap kebetulan semata.</p>
      <p>Sebuah pembuat permen menyatakan bahwa isi kantongnya adalah ${cats.map((c, i) => `${pct(G.claim[i])} ${c}`).join(', ')}. Satu kantong berisi ${G.n} dihitung (batang hitam). Jika klaim itu benar, kantong tersebut seharusnya berisi sekitar ${G.n} × ${G.claim[0]} = ${e1(M.EXP[0])} permen biru, dan seterusnya (bayangan biru).</p>
      <p>Tidak ada kantong yang cocok persis. Batang merah adalah selisihnya, amatan − harapan. Setiap selisih dikuadratkan dan dibagi dengan frekuensi harapannya, lalu bagian-bagian itu bertumpuk menjadi satu angka, yaitu <b>statistik khi-kuadrat</b>, χ² = ${f2(M.CHI)}.</p>
      <p>χ² kecil berarti frekuensi dekat dengan klaim; χ² besar berarti tidak. Bab ini menanyakan seberapa besar yang terlalu besar: untuk satu variabel terhadap distribusi yang diklaim (<b>kecocokan</b>), dan untuk tabel dua arah (<b>homogenitas</b> dan <b>independensi</b>).</p>`,
    cam: { target: [ST.gof - 0.8, 3.0, 0], az: 8, el: 6, dist: 44 }, lit: 'gaps', look: {}, scene: 'gof',
    fig: "Sekantong permen melawan klaim",
  },
  {
    kicker: '8.1', title: "Apakah hasilku tak terduga?", sub: "apa yang dihasilkan oleh kebetulan semata",
    body: `
      <p class="lede">Sampel acak bervariasi. Untuk menilai suatu hasil, bandingkan dengan hasil yang dihasilkan kebetulan semata ketika klaim itu benar.</p>
      <p>Gambar ini mengisi ${M.SIM.n} kantong berisi ${G.n} secara acak dari campuran yang persis sesuai klaim. Setiap kantong simulasi (kiri) sedikit meleset dari frekuensi harapan, dan χ²-nya muncul sebagai satu titik pada diagram titik.</p>
      <p>Bahkan ketika klaim benar, χ² tidak pernah 0, dan biasanya bernilai beberapa satuan. Nilai-nilai sebanyak ${M.SIM.n} ini rata-ratanya ${f2(M.SIM_MEAN)}. Hanya ${M.SIM_BEYOND} dari ${M.SIM.n} (merah) yang mencapai ${f2(M.CHI)} milik kantong sebenarnya: proporsinya ${f3(simP)}.</p>
      <p>Itulah logika setiap uji: <b>jika klaim itu benar, seberapa sering kita melihat hasil setidaknya seekstrem ini?</b> Jika jarang, hasilnya adalah bukti yang <b>signifikan secara statistik</b> terhadap klaim. Jika sering, data tidak memberi alasan untuk meragukannya, dan itu bukan bukti bahwa klaim tersebut benar.</p>
      <p>Kurva abu-abu adalah distribusi χ² yang didekati oleh tumpukan titik. Kurva ini memungkinkan kita mencari peluang tanpa simulasi (8.3).</p>`,
    cam: { target: [ST.sim - 1.8, 2.6, 0], az: 0, el: 4, dist: 54 }, lit: 'simDots', look: {}, scene: 'sim',
    fig: "χ² dari kantong-kantong yang diambil berdasarkan klaim",
  },
  {
    kicker: '8.2', title: "Menyusun uji kecocokan", sub: "hipotesis, frekuensi harapan, syarat",
    body: `
      <p class="lede"><b>Uji khi-kuadrat kecocokan</b> menguji apakah distribusi satu variabel kategorik sesuai dengan distribusi yang diklaim.</p>
      <p><b>Hipotesis</b> berkaitan dengan proporsi populasi, bukan frekuensi sampel:</p>
      <p>H<sub>0</sub>: <i>p</i><sub>biru</sub> = ${G.claim[0]}, <i>p</i><sub>oranye</sub> = ${G.claim[1]}, … , <i>p</i><sub>cokelat</sub> = ${G.claim[5]} (distribusi yang diklaim benar).<br>H<sub>a</sub>: setidaknya satu proporsi berbeda dari klaim.</p>
      <p>H<sub>a</sub> bukan “semuanya berbeda”, dan tidak menyebut arah.</p>
      <p><b>Frekuensi harapan</b> adalah <i>n</i> × <i>p</i><sub><i>i</i></sub>, dihitung dari H<sub>0</sub>:</p>
      <table class="data"><tr><th>warna</th>${cats.map(c => `<td>${c}</td>`).join('')}</tr><tr><th><i>p</i> yang diklaim</th>${G.claim.map(p => `<td>${p}</td>`).join('')}</tr><tr><th>harapan</th>${M.EXP.map(e => `<td>${e1(e)}</td>`).join('')}</tr></table>
      <p>Jumlahnya <i>n</i> = ${G.n}, dan tidak harus bilangan bulat: jangan dibulatkan.</p>
      <p><b>Syarat.</b> <b>Acak:</b> sampel acak (atau eksperimen teracak). <b>10%:</b> pengambilan tanpa pengembalian, <i>n</i> ≤ 10% dari populasi (${G.n} permen jauh kurang dari 10% seluruh permen pembuatnya). <b>Frekuensi besar:</b> setiap frekuensi <i>harapan</i> setidaknya 5; di sini yang terkecil adalah ${e1(Math.min(...M.EXP))}. Periksa frekuensi harapan, bukan frekuensi amatan.</p>`,
    cam: { target: [ST.gof - 3.4, 3.1, 0], az: 4, el: 4, dist: 34 }, lit: 'expected', look: {}, scene: 'gof',
    fig: "Apa yang diprediksi klaim",
  },
  {
    kicker: '8.3', title: "Statistik khi-kuadrat", sub: "selisih kuadrat, diskalakan dengan nilai harapan",
    body: `
      <p class="lede">Statistik χ² menjumlahkan, untuk setiap kategori, selisih kuadrat antara amatan dan harapan, dibagi frekuensi harapan.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`)}</div>
      <table class="data"><tr><th>warna</th><th>O</th><th>E</th><th>O − E</th><th>(O − E)²/E</th></tr>
        ${cats.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${e1(M.EXP[i])}</td><td>${sgn(M.OBS[i] - M.EXP[i])}</td><td>${f2(M.CON[i])}</td></tr>`).join('')}
        <tr><th>total</th><td>${G.n}</td><td>${G.n}</td><td>0</td><td>${f2(M.CHI)}</td></tr></table>
      <p>Selisihnya selalu berjumlah 0, sehingga tidak bisa dijumlahkan begitu saja: pengkuadratan membuat setiap selisih berarti. Pembagian dengan E membuat selisih lebih berarti bila yang diharapkan sedikit: meleset 10 dari harapan 20 lebih berarti daripada meleset 10 dari harapan 200.</p>
      <p><b>Derajat kebebasan</b> adalah banyak kategori dikurangi satu: df = ${M.K} − 1 = ${M.DF}. Setelah lima frekuensi diketahui, yang keenam ditentukan oleh totalnya.</p>
      <p><b>Kontribusi terbesar</b> menunjukkan di mana data dan klaim paling berbeda: ${big}, ${f2(M.CON[M.BIG])} dari ${f2(M.CHI)}, dengan ${M.OBS[M.BIG]} teramati dibanding ${e1(M.EXP[M.BIG])} yang diharapkan: permen ${big} lebih sedikit daripada yang diklaim.</p>`,
    cam: { target: [ST.gof + 0.6, 3.0, 0], az: -6, el: 4, dist: 38 }, lit: 'stack', look: {}, scene: 'gof',
    fig: "Komponen-komponen χ²",
  },
  {
    kicker: '8.3', title: "Nilai p dan kesimpulan", sub: "seberapa jauh ke dalam ekor",
    body: `
      <p class="lede">Nilai-p adalah luas di bawah kurva χ² dengan df uji tersebut, pada dan di luar χ² teramati: nilai besar merupakan bukti terhadap H<sub>0</sub>, jadi uji ini selalu melihat ekor kanan.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF}} \ge ${f2(M.CHI)}) = ${f3(M.P)}`)}</div>
      <p>Simulasi pada 8.1 menghasilkan ${f3(simP)}, hampir sama dengan jawaban ini.</p>
      <p><b>Interpretasi.</b> Dengan mengasumsikan distribusi yang diklaim pembuat permen benar, peluang memperoleh χ² sebesar ${f2(M.CHI)} atau lebih besar karena kebetulan semata dalam sampel acak ${G.n} permen adalah ${f3(M.P)}.</p>
      <p><b>Kesimpulan.</b> Karena <i>p</i> = ${f3(M.P)} &lt; α = ${G.alpha}, tolak H<sub>0</sub>. Ada bukti meyakinkan bahwa distribusi warna permen pembuat ini berbeda dari klaimnya.</p>
      <p>Dengan tabel, bukan teknologi: nilai kritis untuk df = ${M.DF} dan ekor ${G.alpha} adalah χ²* = ${f2(M.CRIT)} (biru). ${f2(M.CHI)} &gt; ${f2(M.CRIT)}, jadi <i>p</i> &lt; ${G.alpha}.</p>
      <p>Seandainya <i>p</i> di atas α, kesimpulannya adalah “tidak ada bukti meyakinkan bahwa distribusinya berbeda”: bukan “klaim itu benar”, dan bukan “terima H<sub>0</sub>”. Uji χ² juga tidak dapat menyatakan ke arah mana distribusinya menyimpang; untuk itu, lihat kontribusi terbesar.</p>`,
    cam: { target: [ST.curve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tail', look: {}, scene: 'curve',
    fig: "Ekor di luar χ²",
  },
  {
    kicker: '8.3', title: "Distribusi khi-kuadrat", sub: "satu keluarga, satu untuk setiap df",
    body: `
      <p class="lede">Distribusi χ² adalah keluarga kurva kepadatan, satu untuk setiap derajat kebebasan.</p>
      <p>Masing-masing hanya bernilai 0 atau lebih, karena χ² adalah jumlah kuadrat. Masing-masing <b>miring ke kanan</b>. <b>Rata-ratanya adalah df</b>, dan untuk df ≥ 2 puncaknya berada di df − 2.</p>
      <p>Saat df bertambah, kurva bergeser ke kanan, melebar, dan menjadi kurang miring (kurva merah bergerak dari df = ${M.FAM.lo} sampai ${M.FAM.hi}). Lebih banyak kategori berarti lebih banyak suku dalam jumlah, sehingga χ² yang lebih besar diharapkan bahkan ketika H<sub>0</sub> benar.</p>
      <p>Jadi χ² yang sama bisa menjadi bukti kuat pada satu df dan tidak berarti pada df lain. Nilai kritis atasnya:</p>
      <table class="data"><tr><th>df</th>${CRITS.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>ekor 0.05</th>${CRITS.map(([, a]) => `<td>${f2(a)}</td>`).join('')}</tr>
        <tr><th>ekor 0.01</th>${CRITS.map(([, , b]) => `<td>${f2(b)}</td>`).join('')}</tr></table>
      <p>Pemeriksaan kasar: χ² yang dekat dengan df-nya adalah hal biasa. ${f2(M.CHI)} milik permen ini lebih dari dua kali df-nya, yaitu ${M.DF}.</p>
      <p>Distribusi χ² hanyalah pendekatan terhadap distribusi sampling sebenarnya dari statistik ini. Pendekatan itu baik bila setiap frekuensi harapan setidaknya 5: itulah sebabnya syarat ini penting.</p>`,
    cam: { target: [ST.family, 2.7, 0], az: -3, el: 3, dist: 40 }, lit: 'famLive', look: {}, scene: 'family',
    fig: "Menjulur ke kanan, berpusat di df",
  },
  {
    kicker: '8.4', title: "Frekuensi harapan pada tabel dua arah", sub: "dari total marginal",
    body: `
      <p class="lede">Untuk tabel dua arah, setiap frekuensi harapan adalah total baris dikali total kolom, dibagi total tabel.</p>
      <div class="eq">${tex(String.raw`\text{expected count} = \frac{\text{row total} \times \text{column total}}{\text{table total}}`)}</div>
      <p>Sampel acak ${M.NT} orang dewasa, masing-masing diklasifikasikan menurut kelompok usia dan sumber berita utama. Frekuensi amatan, dengan frekuensi harapan dalam tanda kurung:</p>
      ${twoWay()}
      <p><b>Mengapa ini berhasil.</b> Secara keseluruhan, ${M.COLT[w1]} dari ${M.NT} orang dewasa (${pct(M.COLT[w1] / M.NT)}) mendapat berita mereka ${T.cols[w1]}. Jika kelompok usia tidak berpengaruh, proporsi yang sama dari ${M.ROWT[w0]} orang dewasa berusia ${T.rows[w0]} akan demikian: ${M.ROWT[w0]} × ${M.COLT[w1]}/${M.NT} = ${M.TE[w0][w1].toFixed(2)}.</p>
      <p>Frekuensi harapan memiliki marjin yang sama dengan frekuensi amatan. Gambar ini menghitung satu sel pada satu waktu: tutup merah adalah frekuensi harapan, dan ubin biru adalah dua total yang menjadi asalnya.</p>
      <p>Pertahankan desimalnya. Frekuensi harapan adalah rata-rata dari banyak sampel, bukan frekuensi yang dapat diamati.</p>`,
    cam: { target: [ST.table - 4.6, 0.3, 1.0], az: -8, el: 44, dist: 42 }, lit: 'tExp', look: {}, scene: 'table',
    fig: "Setiap sel dari baris dan kolomnya",
  },
  {
    kicker: '8.5', title: "Homogenitas atau independensi?", sub: "rancangan penelitian yang menentukan",
    body: `      <p class="lede">Tabel dua arah yang sama dapat berasal dari dua rancangan, dan rancangan itulah yang menentukan ujinya.</p>
      <p><b>Homogenitas</b> (kiri): sampel acak yang <i>terpisah</i> dari beberapa populasi (atau kelompok dalam eksperimen), dengan satu variabel kategorik dicatat. Di sini, satu sampel dari tiap kelompok usia, dan setiap orang ditanya sumber beritanya. Total baris ditentukan oleh rancangan.</p>
      <p>H<sub>0</sub>: distribusi sumber berita sama untuk ketiga kelompok usia. H<sub>a</sub>: distribusi sumber berita tidak sama untuk ketiganya.</p>
      <p><b>Independensi</b> (kanan): <i>satu</i> sampel acak dari satu populasi, dengan dua variabel kategorik dicatat untuk setiap individu. Hanya total tabel yang ditetapkan; berapa banyak yang masuk ke tiap kelompok usia bergantung pada peluang.</p>
      <p>H<sub>0</sub>: tidak ada asosiasi antara kelompok usia dan sumber berita pada orang dewasa (keduanya independen). H<sub>a</sub>: ada asosiasi (keduanya tidak independen).</p>
      <table class="data"><tr><th></th><th>homogenitas</th><th>independensi</th></tr>
        <tr><td>sampel</td><td>satu per populasi atau kelompok</td><td>satu</td></tr><tr><td>variabel</td><td>satu</td><td>dua</td></tr>
        <tr><td>pertanyaan</td><td>distribusinya sama di tiap kelompok?</td><td>ada asosiasi?</td></tr></table>
      <p>Hitungannya sama: frekuensi harapan, χ², df, dan nilai p. <b>Syarat</b>, untuk keduanya: sampel acak (atau penugasan acak); setiap sampel paling banyak 10% dari populasinya; setiap frekuensi harapan paling sedikit 5.</p>`,
    cam: { target: [ST.designs - 2.0, 2.7, 0], az: 0, el: 4, dist: 44 }, lit: 'homog', look: {}, scene: 'designs',
    fig: "Tiga sampel, atau satu",
  },
  {
    kicker: '8.6', title: "Melakukan uji untuk tabel dua arah", sub: "χ² dan df = (r − 1)(c − 1)",
    body: `      <p class="lede">Untuk tabel dua arah, χ² menjumlahkan (O − E)²/E pada setiap sel, dan df = (baris − 1)(kolom − 1).</p>
      <p>Sampel sumber berita adalah satu sampel dengan dua variabel: uji independensi, pada α = ${T.alpha}.</p>
      <p>H<sub>0</sub>: kelompok usia dan sumber berita utama independen pada orang dewasa. H<sub>a</sub>: keduanya berasosiasi.</p>
      <p><b>Syarat.</b> Sampel acak; ${M.NT} kurang dari 10% dari seluruh orang dewasa; frekuensi harapan terkecil adalah ${M.MIN_TE.toFixed(1)}, paling sedikit 5.</p>
      <p>Kontribusi tiap sel (kolom merah):</p>
      <table class="data"><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}</tr>
        ${M.TC.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map(c => `<td>${f2(c)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="eq">${tex(String.raw`\chi^2 = ${f2(M.CHI_T)} \qquad \text{df} = (${M.R}-1)(${M.C}-1) = ${M.DF_T}`)}</div>
      <p>Mengapa (<i>r</i> − 1)(<i>c</i> − 1): dengan margin tetap, setelah sudut 2 × 2 dari tabel terisi, semua sel lainnya ditentukan oleh totalnya.</p>
      <p>Kontribusi terbesar: ${bigT} (${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}: ${M.TO[M.BIG_T[0]][M.BIG_T[1]]} teramati, ${M.TE[M.BIG_T[0]][M.BIG_T[1]].toFixed(1)} harapan) dan ${T.rows[sec[0]]}, ${T.cols[sec[1]]} (${f2(M.TC[sec[0]][sec[1]])}: ${M.TO[sec[0]][sec[1]]} teramati, ${M.TE[sec[0]][sec[1]].toFixed(1)} harapan). Orang dewasa yang lebih muda cenderung daring dan menjauhi media cetak.</p>`,
    cam: { target: [ST.table + 6.8, 0.6, 1.0], az: -8, el: 38, dist: 38 }, lit: 'tContrib', look: {}, scene: 'table',
    fig: "Sembilan kontribusi",
  },
  {
    kicker: '8.6', title: "Kesimpulan, dalam konteks", sub: "bukti adanya asosiasi, bukan sebab-akibat",
    body: `      <p class="lede">Nilai p adalah luas daerah di luar χ² di bawah kurva dengan df = (<i>r</i> − 1)(<i>c</i> − 1), dan kesimpulannya mengenai populasi, sesuai konteks.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF_T}} \ge ${f2(M.CHI_T)}) = ${M.P_T.toFixed(4)}`)}</div>
      <p><b>Kesimpulan.</b> Karena <i>p</i> = ${M.P_T.toFixed(4)} &lt; α = ${T.alpha}, tolak H<sub>0</sub>. Ada bukti yang meyakinkan adanya asosiasi antara kelompok usia dan sumber berita utama pada orang dewasa.</p>
      <p>Dengan nilai kritis: χ²* = ${f2(M.CRIT_T)} untuk df = ${M.DF_T}, dan ${f2(M.CHI_T)} &gt; ${f2(M.CRIT_T)}.</p>
      <p><b>Bukan sebab-akibat.</b> Ini adalah studi observasional: uji ini menemukan asosiasi, dan tidak menyatakan bahwa usia menyebabkan pilihan sumber berita. Hanya eksperimen acak, yang diuji homogenitasnya pada kelompok perlakuannya, yang dapat menunjukkan sebab-akibat.</p>
      <p>Seandainya frekuensi yang sama berasal dari tiga sampel terpisah, kesimpulannya akan berbunyi: ada bukti yang meyakinkan bahwa distribusi sumber berita berbeda di antara ketiga kelompok usia.</p>
      <p><b>Kesalahan umum.</b> Menulis hipotesis tentang sampel; memakai persentase sebagai ganti frekuensi; memeriksa frekuensi teramati, bukan frekuensi harapan; df = <i>rc</i> − 1; menyimpulkan H<sub>0</sub> benar ketika <i>p</i> besar.</p>`,
    cam: { target: [ST.tcurve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tTail', look: {}, scene: 'tcurve',
    fig: "df = 4, dan ekornya",
  },
  {
    kicker: '8.7', title: "Memilih prosedur", sub: "z untuk proporsi, atau χ²",
    body: `      <p class="lede">Untuk data kategorik, pilihan prosedur bergantung pada banyaknya sampel, banyaknya variabel, dan banyaknya kategori.</p>
      <table class="data"><tr><th>data</th><th>prosedur</th></tr>
        <tr><td>satu sampel, variabel dua kategori, klaim tentang <i>p</i></td><td>uji <i>z</i> satu sampel (atau interval) untuk <i>p</i></td></tr>
        <tr><td>dua sampel atau kelompok, variabel dua kategori</td><td><i>z</i> dua sampel untuk <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>satu sampel, satu variabel dengan beberapa kategori, terhadap suatu klaim</td><td>χ² kecocokan, df = <i>k</i> − 1</td></tr>
        <tr><td>beberapa sampel atau kelompok, satu variabel</td><td>χ² homogenitas, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr>
        <tr><td>satu sampel, dua variabel</td><td>χ² independensi, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr></table>
      <p>Prosedur z melakukan pendugaan: menghasilkan selang kepercayaan dan memungkinkan H<sub>a</sub> satu sisi (“lebih besar dari”). Uji χ² hanya menguji, dan H<sub>a</sub>-nya tidak memiliki arah.</p>
      <p>Dengan dua kelompok dan dua kategori, uji <i>z</i> dua sampel dengan H<sub>a</sub> dua sisi dan uji χ² homogenitas memberikan nilai p yang sama (χ² = <i>z</i><sup>2</sup>).</p>
      <p>Baca rancangannya lebih dulu: bagaimana sampel diambil, dan apa yang dicatat tentang setiap individu? Gambar menunjukkan pola yang ditinggalkan tiap rancangan pada data, dan memilih satu prosedur untuk tiap pertanyaan.</p>`,
    cam: { target: [ST.choose, 2.0, 0], az: 0, el: 4, dist: 46 }, lit: 'cHom', look: {}, scene: 'choose',
    fig: "Uji yang mana?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gof = s => M.gofAt(M.clk(s, 'gof'));
const at = (i, j) => `${T.rows[i]}, ${T.cols[j]}`;
export const PLATES = {
  observed: { text: `Isi kantong, dihitung permen demi permen. Ini adalah frekuensi teramati: jumlahnya harus ${G.n}.`,
    facts: s => { const g = gof(s); return [['counted', `${g.m} of ${G.n}`], ...cats.map((c, i) => [c, `${g.counts[i]}`])]; } },
  expected: { text: "Apa yang diprediksi klaim: n dikali setiap proporsi yang diklaim. Dihitung dari H₀ saja, sebelum kantong dibuka.", facts: () => cats.map((c, i) => [c, `${G.n} × ${G.claim[i]} = ${e1(M.EXP[i])}`]) },
  gaps: { text: "Teramati dikurangi harapan untuk setiap warna. Ada yang positif dan ada yang negatif, dan jumlahnya 0: maka masing-masing dikuadratkan sebelum dijumlahkan.", facts: () => cats.map((c, i) => [c, sgn(M.OBS[i] - M.EXP[i])]) },
  stack: { text: `Kontribusi (O − E)²/E, satu balok per warna, ditumpuk: tinggi tumpukan adalah χ². Garis putus-putus adalah nilai kritis untuk df = ${M.DF} pada α = ${G.alpha}.`,
    facts: () => [...cats.map((c, i) => [c, f2(M.CON[i])]), ['χ²', f2(M.CHI)], ['χ²*', f2(M.CRIT)]] },
  simSample: { text: `Satu kantong berisi ${G.n} yang diambil secara acak dari komposisi yang persis sesuai klaim (hitam), dibandingkan dengan frekuensi harapan (biru). Bahkan ketika H₀ benar, frekuensinya tetap meleset.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')); return k ? [['bag', `${k}`], ['χ²', f2(M.SIM_CHI[k - 1])]] : [['bag', "belum ada"]]; } },
  simDots: { text: `Setiap titik adalah χ² dari satu kantong simulasi. Titik merah paling sedikit sebesar χ² kantong sebenarnya, yaitu ${f2(M.CHI)}: proporsinya memperkirakan nilai p.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length; return [['bags', `${k}`], ["χ² ≥ pengamatan", `${b}`], ['proportion', k ? f3(b / k) : '–']]; } },
  simCurve: { text: `Kerapatan χ² dengan df = ${M.DF}, diskalakan untuk ${M.SIM.n} kantong. Titik-titik mengisi di bawahnya.`, facts: () => [["rata-rata kurva", `${M.DF}`], ["rata-rata titik", f2(M.SIM_MEAN)]] },
  simObs: { text: "χ² kantong sebenarnya. Pertanyaannya adalah seberapa sering peluang saja mencapai sejauh ini ke kanan.", facts: () => [['χ²', f2(M.CHI)], ["p simulasi", f3(simP)]] },
  pdf: { text: `Distribusi χ² dengan df = ${M.DF}: bagaimana statistik itu bervariasi dari kantong ke kantong jika klaimnya benar.`, facts: () => [['df', `${M.DF}`], ['mean', `${M.DF}`]] },
  tail: { text: "Nilai p: luas daerah pada dan di luar χ² teramati. Hanya ekor kanan yang dihitung: χ² besar adalah bukti melawan H₀, χ² kecil bukan.", facts: () => [['χ²', f2(M.CHI)], ['p', f3(M.P)], ['α', `${G.alpha}`]] },
  stat: { text: "χ² pengamatan, dari kantong.", facts: () => [['χ²', f2(M.CHI)]] },
  crit: { text: `Nilai kritis: 5% luas daerah berada di luarnya. χ² yang melewatinya memiliki p < ${G.alpha}.`, facts: () => [['χ²*', f2(M.CRIT)], ['df', `${M.DF}`]] },
  fam: { text: "Empat anggota keluarga χ². Masing-masing menjulur ke kanan dan tidak pernah negatif; df yang lebih besar menggeser kurva ke kanan dan membuatnya lebih simetris.", facts: () => M.FAM.dfs.map(d => [`df = ${d}`, `mean ${d}`]) },
  famLive: { text: "Satu kurva χ² dan rata-ratanya, yang sama dengan df-nya. Kurva mulai dari 0 dan tertarik ke kanan oleh ekornya.",
    facts: s => { const d = M.famDf(M.clk(s, 'family')); return [['df', `${d}`], ['mean', `${d}`], ['peak', `${M.mode(d)}`], ["χ²* (0.05)", f2(M.chiStar(0.05, d))]]; } },
  tObs: { text: `Frekuensi teramati, satu balok per sel. Satu sampel acak berisi ${M.NT} orang dewasa.`, facts: () => M.TO.flatMap((r, i) => r.map((o, j) => [at(i, j), `${o}`])) },
  tExp: { text: "Frekuensi harapan jika kedua variabel independen (bayangan biru): total baris × total kolom / total tabel. Tutup merah adalah sel yang sedang dihitung.",
    facts: s => { const [i, j] = M.cellAt(M.clk(s, 'table')); return [['cell', at(i, j)], ["total baris", `${M.ROWT[i]}`], ["total kolom", `${M.COLT[j]}`], ['expected', `${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}`], ['observed', `${M.TO[i][j]}`]]; } },
  margins: { text: "Total setiap baris dan kolom. Frekuensi harapan dibangun dari total ini saja.", facts: () => [...T.rows.map((r, i) => [r, `${M.ROWT[i]}`]), ...T.cols.map((c, j) => [c, `${M.COLT[j]}`]), ['table', `${M.NT}`]] },
  tContrib: { text: "(O − E)²/E setiap sel. Yang tertinggi menunjukkan bagian tabel yang paling menyimpang dari independensi.", facts: () => M.TC.flatMap((r, i) => r.map((c, j) => [at(i, j), f2(c)])) },
  tStack: { text: "Sembilan kontribusi ditumpuk: χ² untuk tabel.", facts: () => [['χ²', f2(M.CHI_T)], ['df', `(${M.R} − 1)(${M.C} − 1) = ${M.DF_T}`]] },
  tPdf: { text: `Distribusi χ² dengan df = ${M.DF_T}.`, facts: () => [['df', `${M.DF_T}`], ['mean', `${M.DF_T}`]] },
  tTail: { text: "Nilai p untuk tabel: luas daerah di luar χ²-nya.", facts: () => [['χ²', f2(M.CHI_T)], ['p', M.P_T.toFixed(4)]] },
  tStat: { text: "χ² tabel.", facts: () => [['χ²', f2(M.CHI_T)]] },
  tCrit: { text: `Nilai kritis untuk df = ${M.DF_T} pada α = ${T.alpha}.`, facts: () => [['χ²*', f2(M.CRIT_T)]] },
  homog: { text: "Tiga populasi, satu sampel acak terpisah dari masing-masing, satu variabel dicatat. Banyaknya yang masuk ke tiap baris ditetapkan sebelumnya. Uji: apakah distribusinya sama?", facts: () => [['samples', '3'], ['variables', "1 (sumber berita)"], ['test', "χ² homogenitas"]] },
  indep: { text: "Satu populasi, satu sampel acak, dua variabel dicatat untuk setiap orang. Hanya totalnya yang ditetapkan. Uji: apakah variabelnya berasosiasi?", facts: () => [['samples', '1'], ['variables', "2 (usia, sumber berita)"], ['test', "χ² independensi"]] },
  c1p: { text: "Satu sampel, satu variabel dengan dua hasil, dibandingkan dengan p yang diklaim.", facts: () => [['procedure', "z satu sampel untuk p"]] },
  c2p: { text: "Dua sampel independen (atau dua kelompok perlakuan), satu variabel dengan dua hasil.", facts: () => [['procedure', "z dua sampel untuk p₁ − p₂"]] },
  cGof: { text: "Satu sampel, satu variabel dengan beberapa kategori, terhadap distribusi yang diklaim.", facts: () => [['procedure', "χ² kecocokan"], ['df', "k − 1"]] },
  cHom: { text: "Beberapa sampel atau kelompok, satu variabel kategorik: apakah distribusinya cocok?", facts: () => [['procedure', "χ² homogenitas"], ['df', "(r − 1)(c − 1)"]] },
  cInd: { text: "Satu sampel, dua variabel kategorik: apakah keduanya berasosiasi?", facts: () => [['procedure', "χ² independensi"], ['df', "(r − 1)(c − 1)"]] },
};

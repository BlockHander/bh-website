// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Genetika populasi dan kuantitatif", sub: "gen dalam populasi, dan sifat yang bervariasi secara bertahap",
    body: `
      <p class="lede">Mendel mengikuti satu persilangan pada satu waktu. Genetika populasi mengikuti setiap salinan suatu gen dalam populasi, dan menanyakan apa yang membuat frekuensinya berubah dari satu generasi ke generasi berikutnya.</p>
      <p>Empat gaya mengubahnya: mutasi, migrasi, seleksi alam, dan hanyutan genetik. Tanpa semuanya, seperti ditunjukkan Hardy dan Weinberg, frekuensi tetap. Bab ini menghitung alel, menguji keseimbangan itu, lalu menambahkan perkawinan sekerabat, seleksi, dan hanyutan satu per satu, dan diakhiri dengan sifat seperti tinggi badan, yang ditentukan banyak gen bersama lingkungan.</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: "Dari genotipe ke alel",
  },
  {
    kicker: '7.1', title: "Frekuensi alel", sub: "menghitung salinannya",
    body: `
      <p class="lede">Dalam genetika, <b>populasi</b> adalah sekelompok individu yang saling kawin. <b>Kolam gen</b>-nya adalah semua alel yang mereka bawa. Golongan darah MN cocok untuk penghitungan: alel <i>M</i> dan <i>N</i> bersifat kodominan, sehingga setiap genotipe dapat dibaca langsung.</p>
      <table class="data">
        <tr><th>genotipe</th><th>orang</th><th>frekuensi genotipe</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>Pada sampel hipotetis berisi ${M.N_PEOPLE.toLocaleString('en-US')} orang ini terdapat ${(2 * M.N_PEOPLE).toLocaleString('en-US')} alel. Setiap orang <i>MM</i> membawa dua <i>M</i>, setiap orang <i>MN</i> satu:</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>Dengan kata lain, p adalah frekuensi <i>MM</i> ditambah setengah frekuensi <i>MN</i>. Pada gambar setiap orang adalah batang dengan dua bagian, satu per alel; bagian-bagian itu kemudian dipilah menurut alel. Frekuensi alel adalah yang diteruskan ke generasi berikutnya, karena setiap gamet membawa satu alel.</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: "Menghitung alel",
  },
  {
    kicker: '7.2', title: "Hukum Hardy–Weinberg", sub: "p² + 2pq + q² = 1",
    body: `
      <p class="lede">Pada 1908 G. H. Hardy dan Wilhelm Weinberg masing-masing menunjukkan bahwa dengan perkawinan acak, frekuensi alel tidak berubah dengan sendirinya, dan frekuensi genotipe menetap pada perbandingan tetap setelah satu generasi.</p>
      <p>Jika gamet bertemu secara acak, sel telur <i>A</i> bertemu sperma <i>A</i> dengan peluang p × p. Jadi genotipenya adalah <b>p²</b> <i>AA</i>, <b>2pq</b> <i>Aa</i>, dan <b>q²</b> <i>aa</i>, dan ini menghasilkan gamet dengan <i>A</i> sebesar p² + pq = p lagi. Hal itu berlaku bila populasinya besar, perkawinannya acak, dan tidak ada mutasi, migrasi, atau seleksi. Setiap asumsi yang dilanggar adalah gaya yang mengubah frekuensi, itulah yang menjadikan hukum ini garis dasar.</p>
      <p>Gambar memplot ketiga proporsi terhadap p. Heterozigot paling umum pada p = ½. Ketika suatu alel langka, hampir semua salinannya berada pada heterozigot. Fibrosis kistik menyerang sekitar 1 dari ${M.CF.births.toLocaleString('en-US')} kelahiran pada orang keturunan Eropa utara, jadi q² = 1/${M.CF.births.toLocaleString('en-US')}, q = ${M.CF_Q}, dan pembawa adalah 2pq = ${pct(M.CF_CARRIER)}, sekitar 1 dari ${Math.round(1 / M.CF_CARRIER)}: sekitar ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)} kali lebih banyak pembawa daripada penderita.</p>
      <p><b>Gen terpaut X.</b> Laki-laki hanya memiliki satu X, sehingga bagian laki-laki yang terkena adalah q itu sendiri. Buta warna merah–hijau menyerang sekitar ${pct(M.XL.q, 0)} laki-laki keturunan Eropa; perempuan memerlukan dua salinan, jadi sekitar q² = ${pct(M.XL.q ** 2, 2)} yang terkena.</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: "Frekuensi genotipe terhadap p",
  },
  {
    kicker: '7.3', title: "Menguji Hardy–Weinberg", sub: "uji χ², satu derajat kebebasan",
    body: `
      <p class="lede">Apakah suatu sampel sesuai dengan proporsi Hardy–Weinberg? Taksir p dari sampel, hitung hitungan harapan, dan bandingkan dengan χ².</p>
      <table class="data">
        <tr><th>genotipe</th><th>teramati</th><th>harapan</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)}. Ada tiga kelas, tetapi derajat kebebasannya adalah 3 − 1 − 1 = ${M.DF}: satu hilang karena hitungan harus berjumlah N, dan satu lagi karena p ditaksir dari data yang sama. Nilai kritis 5% untuk 1 df adalah ${M.CRIT}, jadi sampel itu cocok.</p>
      <p>Kecocokan yang buruk menunjuk pada asumsi yang dilanggar. Heterozigot yang terlalu sedikit menunjukkan perkawinan sekerabat, atau sampel yang mencampur populasi dengan frekuensi berbeda (<b>efek Wahlund</b>). Salah satu homozigot yang terlalu sedikit dapat berarti seleksi terhadapnya, sebelum sampel diambil.</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: "Teramati dan harapan",
  },
  {
    kicker: '7.4', title: "Perkawinan sekerabat", sub: "perkawinan antarkerabat",
    body: `
      <p class="lede">Kerabat berbagi alel yang diwarisi dari leluhur bersama, sehingga anak mereka lebih sering homozigot. <b>Koefisien perkawinan sekerabat</b> F adalah peluang bahwa dua alel seorang individu pada suatu lokus identik menurut keturunan, salinan satu alel leluhur.</p>
      <p>Untuk menemukan F, telusuri setiap lingkar dari satu induk naik ke leluhur bersama lalu turun ke induk yang lain. Jika ada n orang pada lingkar itu (anak tidak dihitung), peluang satu alel diteruskan sepanjang lingkar adalah (½)<sup>n</sup>. Pada sepupu pertama setiap lingkar memiliki ${M.LOOP} orang dan ada dua kakek-nenek:</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>(Jika leluhur bersama itu sendiri sekerabat, setiap suku dikalikan 1 + F<sub>A</sub>.) Perkawinan sekerabat memindahkan genotipe dari heterozigot ke homozigot tanpa mengubah frekuensi alel:</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>Untuk alel resesif pada q = ${M.INB.q}, anak pasangan acak adalah <i>aa</i> dengan peluang ${M.pAA(M.INB.q, 0).toFixed(4)}; anak sepupu pertama, ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)}, sekitar ${M.INB_RATIO.toFixed(1)} kali lebih sering. Makin langka alelnya, makin besar rasionya, itulah sebabnya kelainan resesif yang langka muncul secara tidak proporsional pada anak-anak kerabat. Penurunan kebugaran yang menyusul disebut <b>depresi silang dalam</b>. Penyerbukan sendiri mengurangi separuh heterozigot setiap generasi.</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: "Dua lingkar, F = 1/16",
  },
  {
    kicker: '7.5', title: "Seleksi alam", sub: "kebugaran dan perubahan q",
    body: `
      <p class="lede"><b>Kebugaran</b> w suatu genotipe adalah sumbangan relatifnya pada generasi berikutnya. Jika <i>AA</i>, <i>Aa</i>, dan <i>aa</i> memiliki kebugaran w<sub>AA</sub>, w<sub>Aa</sub>, w<sub>aa</sub>, satu generasi seleksi menghasilkan</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>Alel letal resesif</b> (w<sub>aa</sub> = 0) turun menurut q<sub>t</sub> = q₀/(1 + tq₀). Dari ${M.LETHAL.q0} nilainya ${M.qLethal(10).toFixed(3)} setelah 10 generasi, tetapi untuk turun separuh dari q diperlukan 1/q generasi, sehingga alel langka bersembunyi pada heterozigot dan menurun sangat lambat. Alel letal dominan, sebaliknya, lenyap dalam satu generasi. Alel merugikan yang langka bertahan pada keseimbangan antara mutasi baru dan seleksi, sekitar q̂ = √(μ/s) untuk alel resesif: ${M.Q_MUTSEL} untuk μ = 10<sup>−6</sup> dan alel letal.</p>
      <p><b>Keunggulan heterozigot</b> (overdominansi) mempertahankan kedua alel. Dengan kebugaran 1 − s, 1, 1 − t, q menetap pada q̂ = s/(s + t); pada gambar s = ${M.HETADV.s}, t = ${M.HETADV.t}, q̂ = ${M.Q_HAT}. Contoh klasiknya adalah sel sabit: di daerah malaria, pembawa <i>Hb<sup>A</sup>Hb<sup>S</sup></i> terlindungi dari malaria berat sedangkan orang <i>Hb<sup>S</sup>Hb<sup>S</sup></i> menderita anemia sel sabit, dan alel <i>Hb<sup>S</sup></i> tetap umum.</p>
      <p><b>Migrasi</b> (aliran gen) mencampur populasi: jika pecahan m dari setiap generasi datang dari populasi berfrekuensi Q, maka q′ = (1 − m)q + mQ, dan selisihnya mengecil dengan faktor 1 − m setiap generasi.</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: "Dua jenis seleksi",
  },
  {
    kicker: '7.6', title: "Hanyutan genetik", sub: "kebetulan dalam populasi kecil",
    body: `
      <p class="lede">Alel setiap generasi adalah sampel dari generasi sebelumnya. Pada populasi kecil sampel itu dapat menyimpang jauh, sehingga frekuensi berkelana secara acak: <b>hanyutan genetik</b>.</p>
      <p>Gambar menjalankan ${M.DRIFT.pops} populasi beranggota ${M.DRIFT.N} individu (${2 * M.DRIFT.N} alel masing-masing), semuanya bermula pada p = ${M.DRIFT.p0}, selama ${M.DRIFT.gens} generasi. Masing-masing hanyut sampai alelnya <b>terfiksasi</b> (p = 1) atau <b>hilang</b> (p = 0), setelah itu tidak ada yang berubah. Pada akhirnya ${M.FIXED} terfiksasi, ${M.LOST} hilang, dan ${M.DRIFT.pops - M.FIXED - M.LOST} masih bersegregasi. Populasi saling menyimpang, masing-masing kehilangan variasi, namun rata-rata di antara semuanya tetap dekat ${M.DRIFT.p0}: peluang suatu alel akhirnya terfiksasi sama dengan frekuensinya saat ini. Mutasi netral baru bermula pada 1/(2N), sehingga hampir selalu hilang; yang jarang terfiksasi memerlukan sekitar 4N generasi.</p>
      <p>Yang menentukan adalah <b>ukuran populasi efektif</b> N<sub>e</sub>, biasanya lebih kecil daripada jumlah individu. Dengan jumlah jantan dan betina pembiak yang tidak sama, N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>): ${M.NE_EX.m} jantan dan ${M.NE_EX.f} betina menghasilkan N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)}, bukan ${M.NE_EX.m + M.NE_EX.f}.</p>
      <p><b>Efek pendiri</b> adalah hanyutan ketika sedikit orang memulai populasi baru: sindrom Ellis–van Creveld, bentuk resesif langka dari dwarfisme, jauh lebih umum di antara kaum Amish Orde Lama di Lancaster County, keturunan sekelompok kecil pendiri. <b>Leher botol</b> adalah penurunan tajam jumlah: anjing laut gajah utara diburu hingga mungkin tinggal 20 ekor pada 1890-an, dan populasi besar saat ini memiliki variasi genetik yang sangat sedikit.</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: "Sepuluh populasi yang hanyut",
  },
  {
    kicker: '7.7', title: "Sifat kuantitatif", sub: "banyak gen, heritabilitas, dan respons terhadap seleksi",
    body: `
      <p class="lede">Tinggi badan, hasil panen, dan tekanan darah bervariasi secara kontinu. Semuanya adalah sifat <b>kuantitatif</b> (poligenik): banyak gen, masing-masing berpengaruh kecil, ditambah lingkungan.</p>
      <p>Pada 1909 Herman Nilsson-Ehle menyilangkan gandum merah dan putih. Warna bijinya mengikuti tiga gen dengan alel aditif: n gen demikian menghasilkan ${M.classes(3)} = 2n + 1 kelas warna pada F₂, dengan kedua ekstrem masing-masing (¼)<sup>n</sup> = 1/${1 / M.extreme(3)}. Dengan lebih banyak gen dan sedikit derau lingkungan, kelas-kelas itu mengabur menjadi kurva lonceng.</p>
      <p>Varians sifat itu terbagi menjadi V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub>, dan V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub> (aditif, dominansi, interaksi). <b>Heritabilitas arti luas</b> adalah H² = V<sub>G</sub>/V<sub>P</sub>; <b>arti sempit</b> h² = V<sub>A</sub>/V<sub>P</sub> adalah bagian yang membuat keturunan menyerupai induknya. Nilainya ditaksir dari kemiripan kerabat, misalnya anak kembar: h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>). Heritabilitas milik satu populasi dalam satu lingkungan. Ia tidak menjelaskan mengapa dua kelompok berbeda.</p>
      <p>Pemulia memprediksi <b>respons terhadap seleksi</b> dengan</p>
      <p class="eq">R = h²S</p>
      <p>dengan S, diferensial seleksi, adalah seberapa jauh rata-rata induk terpilih berada di atas rata-rata populasi. Pada gambar (hipotetis) populasi memiliki rata-rata ${M.QT.mean}, ${Math.round(M.SHARE * 100)}% teratas dikawinkan, dengan rata-rata ${M.QT.sel}, sehingga S = ${M.S_DIFF}; dengan h² = ${M.QT.h2}, rata-rata keturunan adalah ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP}. Gen di balik sifat seperti itu ditemukan sebagai <b>QTL</b> (lokus sifat kuantitatif) melalui pemetaan, dan pada manusia melalui studi asosiasi genom lengkap (8.5).</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: "R = h²S",
  },
];

export const PLATES = {
  genotypes: { text: "Orang-orang dalam sampel, sebagai batang yang ukurannya menurut jumlah: MM, MN, dan NN. Dua bagian setiap batang adalah dua alelnya.", facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: "Alel yang sama setelah dipilah: M (merah) dan N (biru).", facts: () => [['M', `${2 * M.MN.MM + M.MN.MN} dari ${2 * M.N_PEOPLE}, p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN}, q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: "Homozigot pada keseimbangan Hardy–Weinberg: p² dan q².", facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: "Heterozigot, 2pq: tertinggi, ½, ketika p = ½.", facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ["Aa", M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: "Hitungan genotipe dalam sampel.", facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: "Hitungan yang diprediksi Hardy–Weinberg dari p sampel itu sendiri.", facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)} (df ${M.DF})`]] },
  family: { text: "Pernikahan sepupu pertama: orang tua kedua sepupu itu bersaudara kandung.", facts: () => [["F anak mereka", '1/16']] },
  loopA: { text: "Satu jalur dari sepupu ke sepupu melalui kakek: lima orang, jadi (½)⁵.", facts: () => [["orang pada lingkar", `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: "Jalur kedua, melalui nenek: (½)⁵ lagi.", facts: () => [["orang pada lingkar", `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: "Alel letal resesif: aa tidak pernah bereproduksi, tetapi pembawa menyembunyikannya.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: "Alel yang dipertahankan oleh keunggulan heterozigot, naik dari langka hingga titik keseimbangannya.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: "Setiap garis adalah frekuensi alel satu populasi: merah jika berakhir terfiksasi, biru jika hilang, abu-abu jika masih bersegregasi.", facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ["masih bersegregasi", `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: "Rata-rata kesepuluh populasi, yang tidak digeser hanyutan secara rata-rata.", facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: "Sifat dalam populasi: kurva lonceng.", facts: () => [['mean', `${M.QT.mean}`], ["simpangan baku", `${M.QT.sd}`]] },
  selected: { text: "Induk yang dipilih untuk dikawinkan: semua yang berada di atas batas.", facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ["rata-ratanya", `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: "Keturunannya: bergeser hanya sebesar h² dari keunggulan induk.", facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};

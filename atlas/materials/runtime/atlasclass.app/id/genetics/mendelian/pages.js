// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const K3 = M.kinds(3), K2 = M.kinds(2);
const phase = (s, run) => { const u = M.phase(s.c, run); return M.resetting(u) ? 0 : u; };

export const PAGES = [
  {
    kicker: "Bab 1", title: "Pewarisan Mendel", sub: "segregasi, pemilahan bebas, dan peluang",
    body: `
      <p class="lede">Gen berpasangan, dan induk mewariskan satu dari setiap pasangan secara acak. Hampir semua isi bab ini berasal dari satu kalimat itu dan kaidah peluang.</p>
      <p>Gregor Mendel menemukannya dari kacang kapri. Ia menerbitkan hasilnya pada 1866, dan hasil itu diabaikan sampai tiga ahli botani, Hugo de Vries, Carl Correns, dan Erich von Tschermak, menemukan pola yang sama pada 1900.</p>
      <p>Bab ini dimulai dengan satu gen, lalu dua, lalu sebarang jumlah, dan menunjukkan cara memprediksi suatu persilangan serta menguji prediksi itu dengan data hitungan. Setelah itu bab ini beralih ke gen yang alelnya bercampur, mematikan, atau saling menutupi, dan ke cara membaca pewarisan dari silsilah keluarga.</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '1.1', title: "Hukum segregasi", sub: "satu alel dari setiap induk",
    body: `
      <p class="lede">Mendel menyilangkan kapri berbiji bulat galur murni dengan yang berbiji keriput. Setiap biji F<sub>1</sub> bulat. Ketika tanaman F<sub>1</sub> menyerbuk sendiri, F<sub>2</sub> berbanding sekitar 3 bulat : 1 keriput. Ia melihat hal yang sama pada ketujuh sifat yang ia teliti:</p>
      <table class="data">
        <tr><th>sifat</th><th>dominan</th><th>resesif</th><th>rasio</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>ketujuhnya</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>Penjelasannya: setiap tanaman membawa dua salinan faktor keturunan, yang kini disebut <b>gen</b>, dan salinan itu bisa berbeda. Versi-versinya adalah <b>alel</b>: <i>R</i> (bulat) dan <i>r</i> (keriput). Kedua alel pada satu tanaman <b>bersegregasi</b> ke gamet yang berbeda, sehingga tanaman <i>Rr</i> membentuk gamet <i>R</i> dan <i>r</i> dalam jumlah sama. Gamet bergabung secara acak.</p>
      <p>Kotak pada gambar adalah <b>kotak Punnett</b>: sel telur di sisi kiri, sperma di sisi atas, dan setiap sel adalah satu pembuahan yang sama-sama mungkin. Genotipenya menjadi 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>. Karena <i>R</i> <b>dominan</b>, <i>RR</i> dan <i>Rr</i> tampak sama, dan fenotipenya 3 : 1.</p>
      <p>Biji bulat bisa <i>RR</i> atau <i>Rr</i>. Suatu <b>uji silang</b> dengan <i>rr</i> yang resesif dapat membedakannya: <i>RR</i> × <i>rr</i> menghasilkan semuanya bulat, <i>Rr</i> × <i>rr</i> menghasilkan 1 bulat : 1 keriput.</p>
      <p>Dasar fisiknya adalah meiosis: kedua alel berada pada dua anggota sepasang kromosom homolog, yang menuju gamet berbeda pada meiosis I.</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: "Persilangan monohibrid",
  },
  {
    kicker: '1.2', title: "Pemilahan bebas", sub: "metode cabang",
    body: `
      <p class="lede">Gen pada kromosom yang berbeda memilah secara bebas: alel mana dari satu gen yang diterima gamet tidak memberi tahu apa pun tentang alel mana dari gen lain yang diterimanya.</p>
      <p>Jadi persilangan dua gen adalah dua persilangan satu gen sekaligus, dan peluangnya dikalikan. Pada <i>Aa Bb</i> × <i>Aa Bb</i>, P(<i>A</i>_) = 3/4 dan P(<i>B</i>_) = 3/4, sehingga</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>dan keempat fenotipe muncul dengan rasio 9 : 3 : 3 : 1. Gambar menampilkannya sebagai <b>diagram cabang</b>: satu percabangan untuk setiap gen, setiap cabang diberi bobot peluangnya, dan peluang sebuah ujung adalah hasil kali sepanjang jalurnya.</p>
      <p>Metode ini tetap berlaku ketika kotak Punnett tidak lagi praktis. Untuk tiga gen, <i>Aa Bb Cc</i> × <i>Aa Bb Cc</i>:</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>gen heterozigot pada kedua induk</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>jenis gamet</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>genotipe di antara keturunan</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>fenotipe (dominansi penuh)</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>sel pada kotak Punnett</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>Dua kaidah melakukan semua pekerjaan. <b>Kaidah perkalian</b>: untuk kejadian yang saling bebas, P(A dan B) = P(A) P(B). <b>Kaidah penjumlahan</b>: untuk kejadian yang saling lepas, P(A atau B) = P(A) + P(B). Peluang heterozigot dari <i>Aa</i> × <i>Aa</i> adalah 1/4 + 1/4 = 1/2: <i>A</i> dari sel telur dan <i>a</i> dari sperma, atau sebaliknya.</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: "Peluang dikalikan sepanjang cabang",
  },
  {
    kicker: '1.3', title: "Binomial", sub: "berapa orang dalam satu keluarga",
    body: `
      <p class="lede">Dua pembawa suatu kelainan resesif memiliki peluang 1/4 untuk setiap anaknya terkena, secara saling bebas. Berapa peluang tepat dua dari empat anak mereka yang terkena?</p>
      <p>Satu urutan, misalnya terkena, terkena, tidak terkena, tidak terkena, memiliki peluang (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256. Tetapi kedua anak yang terkena bisa saja dua mana pun dari keempatnya, dan ada C(4, 2) = 6 urutan seperti itu, semuanya saling lepas:</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>Secara umum, jika setiap dari <i>n</i> percobaan yang saling bebas berhasil dengan peluang <i>p</i>,</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>terkena dari 4</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>peluang (/256)</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>Kelima peluang itu berjumlah 1. Keluarga yang paling mungkin memiliki satu anak terkena, bukan 4 × 1/4 = 1 yang “diharapkan”: rasio menggambarkan jumlah besar, dan keluarga beranak empat itu kecil.</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: "Keluarga beranak empat, menurut jumlah yang terkena",
  },
  {
    kicker: '1.4', title: "Menguji suatu rasio", sub: "uji kecocokan kai-kuadrat",
    body: `
      <p class="lede">Data hitungan tidak pernah cocok persis dengan suatu rasio. <b>Uji kai-kuadrat</b> menanyakan apakah selisihnya cukup kecil untuk dianggap kebetulan.</p>
      <p>F<sub>2</sub> dihibrid Mendel berjumlah ${M.NTOT} biji. Hipotesis nolnya adalah gen-gen itu memilah secara bebas, sehingga kelasnya seharusnya 9 : 3 : 3 : 1, dan hitungan harapan suatu kelas adalah ${M.NTOT} dikalikan pecahannya:</p>
      <table class="data">
        <tr><th>kelas</th><th>teramati <i>o</i></th><th>harapan <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>Ada 4 kelas, sehingga <b>derajat kebebasan</b> = 4 − 1 = ${M.DF}. Nilai kritis untuk df = 3 pada <i>p</i> = 0.05 adalah ${M.CRIT[3]}. Di sini χ² jauh di bawahnya (<i>p</i> ≈ ${f(M.P_VALUE)}): kita gagal menolak pemilahan bebas.</p>
      <p>Dua peringatan. Uji ini memakai <b>hitungan</b>, tidak pernah persentase, karena persentase yang sama dari lebih banyak biji merupakan bukti yang lebih kuat. Dan uji ini mensyaratkan setiap hitungan harapan paling sedikit sekitar 5.</p>
      <p>χ² yang besar berarti data tidak cocok; ia tidak menjelaskan sebabnya. Gen berpautan (bab 2), alel letal, atau biji yang mati tidak merata semuanya dapat menaikkannya.</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: "Teramati dibandingkan harapan",
  },
  {
    kicker: '1.5', title: "Dominansi dan pengecualiannya", sub: "bercampur, keduanya, dan kematian",
    body: `
      <p class="lede">Dominansi adalah hubungan antara pengaruh dua alel terhadap suatu fenotipe, bukan sifat suatu alel. Ketujuh sifat Mendel kebetulan menunjukkan dominansi penuh.</p>
      <p><b>Dominansi tidak sempurna:</b> heterozigot berada di antara kedua induknya. Snapdragon merah (<i>C</i><sup>R</sup><i>C</i><sup>R</sup>) disilangkan dengan putih (<i>C</i><sup>W</sup><i>C</i><sup>W</sup>) menghasilkan merah muda, dan merah muda × merah muda menghasilkan 1 merah : 2 merah muda : 1 putih. Rasio fenotipe sama dengan rasio genotipe, karena setiap genotipe tampak berbeda. Satu alel <i>C</i><sup>R</sup> menghasilkan pigmen setengah dari dua alel.</p>
      <p><b>Kodominansi:</b> heterozigot menunjukkan keduanya. Pada golongan darah ABO, <i>I</i><sup>A</sup> dan <i>I</i><sup>B</sup> masing-masing memasang gulanya sendiri pada sel darah merah, sehingga <i>I</i><sup>A</sup><i>I</i><sup>B</sup> bergolongan AB, dan keduanya dominan terhadap <i>i</i>. Tiga alel menghasilkan ${M.genotypeCount(3)} genotipe tetapi ${M.ABO.phenotypes} fenotipe (A, B, AB, O). Dengan <i>n</i> alel dari satu gen terdapat <i>n</i>(<i>n</i> + 1)/2 genotipe.</p>
      <p><b>Alel letal:</b> pada 1905 Lucien Cuénot menemukan bahwa mencit kuning yang disilangkan sesamanya menghasilkan anak kuning dan bukan kuning dengan perbandingan 2 : 1, tidak pernah 3 : 1, dan tidak ada galur kuning murni. Alel kuning <i>A</i><sup>Y</sup> (ditulis <i>Y</i> pada gambar) dominan untuk warna bulu tetapi resesif untuk kematian: embrio <i>YY</i> mati, sehingga menghilangkan 1/4 yang seharusnya <i>YY</i>.</p>
      <p>Masing-masing hal ini mengubah suatu rasio, dan masing-masing tetap bersifat Mendel: alel tetap bersegregasi seperti biasa, hanya fenotipenya yang berbeda.</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: "Snapdragon merah muda dan mencit yang hilang",
  },
  {
    kicker: '1.6', title: "Epistasis", sub: "satu gen menutupi gen lain",
    body: `
      <p class="lede">Ketika dua gen bekerja dalam satu jalur, yang satu dapat menyembunyikan pengaruh yang lain. Inilah <b>epistasis</b>, dan ia menggolongkan 16 kotak persilangan dihibrid menjadi lebih sedikit kelas.</p>
      <p>Pada gambar, 16 kotak <i>Aa Bb</i> × <i>Aa Bb</i> tetap sama; hanya aturan yang mengubah genotipe menjadi fenotipe yang berubah.</p>
      <table class="data">
        <tr><th>interaksi</th><th>contoh</th><th>rasio</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>Epistasis resesif:</b> pada anjing Labrador retriever, <i>B</i> (hitam) dominan terhadap <i>b</i> (cokelat), tetapi anjing <i>ee</i> tidak dapat memasukkan pigmen gelap ke bulunya dan berwarna kuning apa pun gen <i>B</i>-nya. 3 <i>B</i>_<i>ee</i> dan 1 <i>bbee</i> menyatu: 9 : 3 : 4.</p>
      <p><b>Epistasis resesif ganda:</b> dua gen masing-masing membuat satu enzim dari satu jalur menuju pigmen ungu. Salah satu gen yang homozigot resesif memutus jalur itu, sehingga hanya <i>C</i>_<i>P</i>_ yang ungu: 9 : 7. Bateson dan Punnett menyilangkan dua kapri manis putih dan memperoleh tanaman F<sub>1</sub> berbunga ungu, karena tiap induk rusak pada langkah yang berbeda.</p>
      <p><b>Epistasis dominan:</b> pada labu musim panas, <i>W</i> yang dominan menghasilkan buah putih apa pun gen lainnya; pada tanaman <i>ww</i>, <i>Y</i>_ berwarna kuning dan <i>yy</i> hijau: 12 : 3 : 1.</p>
      <p>Rasio yang termodifikasi adalah petunjuk tentang suatu jalur: 9 : 7 berarti dua langkah dalam satu lintasan, yang salah satunya dapat gagal.</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: "Enam belas kotak, empat rasio",
  },
  {
    kicker: '1.7', title: "Silsilah", sub: "pewarisan yang dibaca dari sebuah keluarga",
    body: `
      <p class="lede">Persilangan pada manusia tidak dapat dirancang, sehingga ahli genetika membaca <b>silsilah</b> suatu keluarga: persegi untuk laki-laki, lingkaran untuk perempuan, simbol terisi untuk orang yang terkena, dan generasi dengan angka Romawi.</p>
      <table class="data">
        <tr><th>pola</th><th>tanda</th></tr>
        <tr><td>resesif autosomal</td><td>anak terkena dari orang tua yang tidak terkena; melompati generasi; kedua jenis kelamin sama</td></tr>
        <tr><td>dominan autosomal</td><td>setiap orang yang terkena memiliki orang tua yang terkena; sekitar setengah anak dari orang tua yang terkena ikut terkena</td></tr>
        <tr><td>resesif terpaut X</td><td>kebanyakan laki-laki, berkerabat melalui ibu yang tidak terkena; tidak pernah dari ayah ke anak laki-laki</td></tr>
        <tr><td>dominan terpaut X</td><td>ayah yang terkena mewariskannya kepada semua anak perempuan dan tidak ada anak laki-laki</td></tr>
      </table>
      <p>Pada gambar, II-1 terkena padahal orang tuanya tidak: sifatnya resesif dan kedua orang tuanya <i>Aa</i>. Saudara perempuannya II-2 tidak terkena, jadi ia bukan <i>aa</i>. Dari tiga kemungkinan tersisa yang sama-sama mungkin, <i>AA</i>, <i>Aa</i>, <i>aA</i>, dua menjadikannya pembawa:</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>Pasangannya adalah pembawa yang sudah diketahui. Agar anak mereka terkena, ia harus pembawa dan keduanya harus menurunkan <i>a</i>:</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>Dua penyempurnaan penting pada keluarga nyata. <b>Penetrasi</b> adalah pecahan orang dengan suatu genotipe yang menampakkan fenotipenya sama sekali; alel dominan dengan penetrasi 80% dapat tampak melompati satu generasi. <b>Ekspresivitas</b> adalah seberapa kuat fenotipe itu tampak pada mereka yang menampakkannya.</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: "Silsilah autosomal resesif",
  },
];

export const PLATES = {
  monoGametes: { text: "Gamet tanaman Rr, sel telur di sisi kiri dan sperma di sisi atas: separuh membawa R (merah, dominan), separuh r (putih).", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Setiap sel adalah satu pembuahan, sama-sama mungkin: satu alel dari sel telur, satu dari sperma.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)} dari 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "Keturunannya: biji RR dan Rr bulat, rr keriput.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: "Satu percabangan untuk setiap gen. Percabangan A terbagi menjadi 3/4 A_ dan 1/4 aa; setiap cabangnya kemudian terbagi dengan cara yang sama untuk B, secara bebas.", facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', "gen pada kromosom yang berbeda"]] },
  leaves: { text: "Peluang setiap ujung adalah hasil kali sepanjang jalurnya, dalam enam belasan.", facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: "Peluang k dari 4 anak terkena jika masing-masing terkena dengan peluang 1/4.", facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: "Tepat dua dari empat: setiap urutan memiliki peluang (1/4)²(3/4)² = 9/256, dan keenam urutan itu bergantian di atas grafik.", facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: "Hitungan Mendel untuk keempat kelas biji, dihitung seiring gambar berjalan.", facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: "Apa yang diprediksi 9 : 3 : 3 : 1 untuk jumlah biji yang sama.", facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: "χ² bertambah seiring hitungan, digambar sesuai skala terhadap nilai kritis untuk df = 3 pada p = 0.05.", facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [["χ² sejauh ini", f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ["χ² akhir", f(M.CHI2, 3)], ["nilai kritis", `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: "F₂ snapdragon merah × putih. Heterozigot merah muda membuat setengah pigmen; setiap genotipe memiliki warnanya sendiri.", facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: "Mencit Yy × Yy. Seperempat YY mati sebagai embrio, sehingga anak yang lahir adalah 2 kuning : 1 bukan kuning.", facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ["kuning lahir", '2/3'], ["bukan kuning lahir", '1/3']] },
  epiGrid: { text: "16 genotipe persilangan dihibrid. Genotipenya tidak pernah berubah; yang berubah adalah aturan yang menggolongkannya menjadi fenotipe.", facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: "Berapa dari 16 kotak yang masuk ke setiap fenotipe menurut aturan saat ini.", facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: "Dua orang tua tidak terkena dengan anak laki-laki terkena: keduanya harus pembawa, jadi sifatnya resesif.", facts: () => [["I-1, I-2", "Aa"], ['II-1', 'aa'], ['II-2', "AA atau Aa"]] },
  pedRisk: { text: "Peluang anak mereka aa: II-2 harus pembawa (2/3), dan kedua orang tua harus menurunkan a (1/4).", facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};

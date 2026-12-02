// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const pct = (x, n = 1) => `${+(x * 100).toFixed(n)}%`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Pautan dan pemetaan", sub: "letak gen pada kromosom",
    body: `
      <p class="lede">Hukum kedua Mendel berlaku untuk gen pada kromosom yang berbeda. Gen pada kromosom yang sama diwariskan bersama, kecuali pindah silang memisahkannya, dan seberapa sering hal itu terjadi mengukur seberapa jauh jaraknya.</p>
      <p>Gagasan itu mengubah kromosom menjadi peta. Pada ${M.MORGAN.year} Thomas Hunt Morgan mengaitkan sebuah gen dengan kromosom untuk pertama kalinya, dan tiga tahun kemudian muridnya, Alfred Sturtevant, menggambar peta genetik pertama, yaitu gen-gen pada kromosom X lalat buah.</p>
      <p>Bab ini mengikuti jalan itu: gen pada kromosom seks, pautan dan rekombinasi, persilangan tiga titik yang mengurutkan gen, mengapa jarak peta bukan frekuensi rekombinasi, dan bagaimana gen manusia dipetakan dari keluarga.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: "Induk betina bermata putih, induk jantan bermata merah",
  },
  {
    kicker: '2.1', title: "Kromosom seks dan pautan X", sub: "Lalat bermata putih Morgan",
    body: `
      <p class="lede">Pada banyak hewan, jenis kelamin berkaitan dengan sepasang kromosom yang berbeda. Pada manusia dan lalat buah, betina XX dan jantan XY.</p>
      <p>Cara penentuan jenis kelamin berbeda-beda. Pada mamalia, gen <i>SRY</i> pada Y memulai perkembangan jantan, sehingga orang XXY laki-laki dan orang X (sindrom Turner) perempuan. Pada lalat buah, Y tidak menentukan: yang menentukan adalah rasio kromosom X terhadap set autosom, sehingga lalat XXY betina dan lalat X jantan. Burung menggunakan Z dan W, dengan betina ZW.</p>
      <p>Pada ${M.MORGAN.year} Morgan menemukan seekor jantan bermata putih di antara lalat bermata merahnya. Disilangkan dengan betina bermata merah, ia menghasilkan keturunan bermata merah semua, dan F<sub>2</sub>-nya 3 merah : 1 putih, tetapi setiap lalat bermata putih adalah jantan. Ia mengusulkan bahwa gen warna mata berada pada X, yang tidak dimiliki padanannya oleh Y.</p>
      <p>Persilangan resiprokal memberi petunjuk. Betina bermata putih (X<sup>w</sup>X<sup>w</sup>) × jantan bermata merah (X<sup>+</sup>Y), pada gambar:</p>
      <table class="data">
        <tr><th></th><th>sperma X<sup>+</sup></th><th>sperma Y</th></tr>
        <tr><th>sel telur X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> anak betina bermata merah</td><td>X<sup>w</sup>Y anak jantan bermata putih</td></tr>
      </table>
      <p>Anak betina menerima X ayahnya, anak jantan X ibunya, sehingga sifat itu berpindah “silang” dari ibu ke anak laki-laki. Individu jantan memiliki satu salinan setiap gen X (ia <b>hemizigot</b>), sehingga alel resesif pada X selalu tampak padanya. Itulah sebabnya kelainan resesif terpaut X seperti hemofilia A dan buta warna merah-hijau jauh lebih umum pada laki-laki.</p>
      <p>Persilangan resiprokal yang memberi hasil berbeda adalah ciri khas pautan seks. Pada 1916 Calvin Bridges menuntaskan pembuktiannya: lalat langka yang luar biasa dengan warna mata tak terduga memiliki persis kromosom seks abnormal yang diramalkan teori.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: "Xʷ Xʷ × X⁺ Y",
  },
  {
    kicker: '2.2', title: "Pautan dan rekombinasi", sub: "gen yang diwariskan bersama",
    body: `
      <p class="lede">Dua gen pada satu kromosom saling <b>berpaut</b>. Gamet menerima keduanya dalam kombinasi yang didapat induknya, kecuali pindah silang di antara keduanya pada meiosis I menukarkannya ke homolog yang lain.</p>
      <p>Ambil seekor lalat yang menerima <i>A B</i> dari satu induk dan <i>a b</i> dari induk yang lain: <b>kopling</b> (cis), ditulis <i>A B</i>/<i>a b</i>. (<i>A b</i>/<i>a B</i> adalah <b>repulsi</b>, trans.) Uji silang dengan <i>a b</i>/<i>a b</i> menunjukkan langsung setiap gametnya. Pada persilangan hipotetis:</p>
      <table class="data">
        <tr><th>gamet</th><th>keturunan</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>Gen yang tidak berpaut akan menghasilkan empat kelas dalam jumlah sama. Di sini kelas parental mendominasi, tanda adanya pautan. <b>Frekuensi rekombinasi</b> adalah</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>Wawasan Sturtevant adalah bahwa pindah silang kira-kira sama mungkinnya terjadi di mana saja, sehingga gen yang lebih berjauhan lebih sering berekombinasi. Satu <b>unit peta</b>, atau <b>sentimorgan</b> (cM), adalah 1% rekombinasi: <i>A</i> dan <i>B</i> berjarak sekitar ${Math.round(M.RF * 100)} cM.</p>
      <p>Gambar menjalankan ${M.LINK.events} meiosis, masing-masing dengan satu pindah silang di tempat berbeda. Hanya yang jatuh di antara <i>A</i> dan <i>B</i> yang menghasilkan kromatid rekombinan.</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Hanya pindah silang di antara A dan B yang dihitung",
  },
  {
    kicker: '2.3', title: "Uji silang tiga titik", sub: "urutan dan jarak sekaligus",
    body: `
      <p class="lede">Menyilangkan heterozigot rangkap tiga dengan resesif rangkap tiga menghasilkan delapan kelas keturunan, dan kelas-kelas itu mengungkapkan urutan gen serta jaraknya.</p>
      <table class="data">
        <tr><th>gamet (gen dicantumkan a, b, c)</th><th>keturunan</th><th>jenis</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. Parental:</b> dua kelas terbesar, <i>A B C</i> dan <i>a b c</i>. <b>2. Pindah silang ganda:</b> dua kelas terkecil, <i>A B c</i> dan <i>a b C</i>. Pindah silang ganda hanya menukar gen <b>tengah</b>, dan jika dibandingkan dengan parental, <i>C</i>-lah yang berpindah: urutannya <i>A</i>–<i>C</i>–<i>B</i>.</p>
      <p><b>3. Jarak:</b> rekombinan tiap selang adalah pindah silang tunggalnya ditambah pindah silang ganda, yang merekombinasi kedua selang:</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>Jadi <i>A</i> dan <i>B</i> berjarak ${M.D_AB} cM. Menghitung langsung hanya rekombinan <i>A</i>–<i>B</i> menghasilkan ${M.RF_AB}%: pindah silang ganda mengembalikan <i>A</i> dan <i>B</i> ke kombinasi parentalnya dan tersembunyi.</p>
      <p><b>4. Interferensi:</b> jika pindah silang pada kedua selang bersifat bebas, pindah silang ganda akan berjumlah ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)}. Yang teramati ${M.DCO}.</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>Satu pindah silang membuat pindah silang lain di dekatnya kurang mungkin. Interferensi positif seperti ini adalah aturannya.</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: "Gen tengah berpindah pada pindah silang ganda",
  },
  {
    kicker: '2.4', title: "Jarak peta dan batas atas 50%", sub: "fungsi pemetaan",
    body: `
      <p class="lede">Frekuensi rekombinasi tidak pernah melebihi 50%, sejauh apa pun jarak dua gen. Pindah silang hanya melibatkan dua dari empat kromatid pada suatu tetrad, dan dengan banyak pindah silang kedua gen berakhir teracak: separuh gamet parental, separuh rekombinan.</p>
      <p>Jarak peta adalah rata-rata jumlah pindah silang antara dua gen per kromatid, × 100. Untuk gen yang dekat, keduanya sama. Untuk gen yang jauh, pindah silang berjumlah genap memulihkan kombinasi parental, dan rekombinasi tertinggal dari jarak.</p>
      <p>Jika pindah silang terjadi secara bebas (tanpa interferensi), fungsi pemetaan Haldane menghubungkannya, dengan <i>d</i> dalam Morgan (1 M = 100 cM):</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>Rekombinasi terukur sebesar ${pct(M.HAL_R, 0)} menjadi</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>Itulah sebabnya peta dibuat dengan menjumlahkan selang-selang pendek, tidak pernah dari satu selang panjang. Gen pada satu kromosom dapat berjarak lebih dari 50 cM pada peta namun tetap memilah bebas seolah tidak berpaut: keduanya tetap <b>sintenik</b>, berada pada satu kromosom, yang hanya ditunjukkan oleh peta.</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: "Rekombinasi mendatar pada 50%",
  },
  {
    kicker: '2.5', title: "Memetakan gen manusia", sub: "Skor LOD",
    body: `
      <p class="lede">Keluarga manusia kecil, sehingga pautan antara gen penyakit dan penanda ditimbang sebagai bukti: berapa kali lebih mungkin anak-anak keluarga itu jika keduanya berpaut pada fraksi rekombinasi θ dibandingkan jika tidak berpaut (θ = 0.5)?</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>untuk <i>n</i> meiosis informatif dengan <i>k</i> di antaranya rekombinan. Pada keluarga di gambar, ${M.LOD.k} dari ${M.LOD.n} anak adalah rekombinan. Perkiraan terbaik adalah θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta}, dengan</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>Data itu 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)} kali lebih mungkin dengan adanya pautan. Karena keluarga yang saling bebas mengalikan kemungkinannya, skor LOD-nya <b>dijumlahkan</b>. Menurut kesepakatan, total 3 atau lebih (peluang 1,000 banding 1) dianggap bukti pautan, dan −2 atau kurang sebagai bukti yang menentang. Dua keluarga seperti ini menghasilkan ${f(2 * M.LOD_MAX)}, melampaui ambang.</p>
      <p>Pemetaan pautan pada keluarga menemukan gen penyakit Huntington dan fibrosis kistik pada 1980-an. Studi asosiasi genom-lebar (bab 8) kini melakukan banyak pekerjaan ini pada populasi besar.</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: "Bukti pautan, dijumlahkan dari semua keluarga",
  },
];

export const PLATES = {
  xlGametes: { text: "Sel telur induk betina semuanya membawa Xʷ (putih); sperma induk jantan membawa X⁺ (merah) atau Y (tinta, pendek).", facts: () => [['eggs', 'Xʷ'], ['sperm', "X⁺ atau Y"]] },
  xlKids: { text: "Setiap anak betina menerima X⁺ ayahnya dan bermata merah; setiap anak jantan menerima Xʷ ibunya dan bermata putih.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)} dari 4`], ['daughters', "semuanya merah"], ['sons', "semuanya putih"]] },
  linkChroms: { text: "Satu kromatid dari setiap homolog pada lalat A B / a b. Pindah silang menukar semua yang ada di sebelah kanannya.", facts: () => [["A pada", `${M.LINK.A}`], ["B pada", `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: "Tempat pindah silang meiosis ini terjadi. Di antara A dan B kromatid menjadi rekombinan (A b, a B); di luarnya, A dan B tetap bersama.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ["pindah silang pada", f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: "Hitungan berjalan. Dalam jangka panjang, bagian rekombinan adalah pecahan kromosom di antara kedua gen.", facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ["bagian yang diharapkan", pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: "Dua homolog heterozigot rangkap tiga, dengan A, C, dan B dalam urutan sebenarnya. Gambar menelusuri tanpa pindah silang, satu di setiap selang, dan keduanya.", facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', "A – C – B"]] },
  threeBars: { text: "Delapan kelas uji silang. Biru: parental. Putih: pindah silang tunggal. Merah: pindah silang ganda, yang paling jarang.", facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: "Fungsi pemetaan Haldane: rekombinasi terhadap jarak peta ketika pindah silang bersifat bebas. Kurvanya mendatar menuju 50%.", facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: "r = d: rekombinasi seandainya setiap pindah silang tampak. Gen yang dekat mengikutinya; gen yang jauh jatuh jauh di bawahnya.", facts: () => [["rekombinasi 30%", `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: "Skor LOD satu keluarga dengan 1 rekombinan dalam 10 meiosis, pada setiap nilai θ.", facts: () => [["θ puncak", `${M.LOD.theta}`], ["LOD puncak", f(M.LOD_MAX)]] },
  lodTwo: { text: "Dua keluarga bebas dengan jenis yang sama: skor LOD-nya dijumlahkan, dan puncaknya melewati 3.", facts: () => [["LOD puncak", f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};

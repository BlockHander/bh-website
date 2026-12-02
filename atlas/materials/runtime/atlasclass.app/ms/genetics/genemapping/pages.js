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
    kicker: "Bab 2", title: "Pautan dan pemetaan", sub: "kedudukan gen pada kromosom",
    body: `
      <p class="lede">Hukum kedua Mendel berlaku bagi gen pada kromosom berbeza. Gen pada kromosom yang sama bergerak bersama, melainkan pindah silang memisahkannya, dan seberapa kerap ia berlaku mengukur seberapa jauh gen itu terpisah.</p>
      <p>Idea itu menjadikan kromosom sebuah peta. Pada ${M.MORGAN.year} Thomas Hunt Morgan mengaitkan satu gen dengan satu kromosom buat pertama kali, dan tiga tahun kemudian pelajarnya Alfred Sturtevant melukis peta genetik pertama, bagi gen pada kromosom X lalat buah.</p>
      <p>Bab ini mengikuti laluan itu: gen pada kromosom seks, pautan dan rekombinasi, kacukan tiga titik yang menyusun gen, mengapa jarak peta bukan frekuensi rekombinasi, dan bagaimana gen manusia dipetakan daripada keluarga.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: "Ibu bermata putih, bapa bermata merah",
  },
  {
    kicker: '2.1', title: "Kromosom seks dan pautan X", sub: "Lalat bermata putih Morgan",
    body: `
      <p class="lede">Pada banyak haiwan, jantina berkait dengan sepasang kromosom yang berbeza. Pada manusia dan lalat buah, betina ialah XX dan jantan XY.</p>
      <p>Cara jantina ditentukan berbeza-beza. Pada mamalia gen <i>SRY</i> pada Y memulakan perkembangan jantan, jadi orang XXY ialah lelaki dan orang X (sindrom Turner) perempuan. Pada lalat buah Y tidak menentukan: nisbah kromosom X kepada set autosom yang menentukan, jadi lalat XXY ialah betina dan lalat X jantan. Burung menggunakan Z dan W, dengan betina ZW.</p>
      <p>Pada ${M.MORGAN.year} Morgan menemui seekor jantan bermata putih di kalangan lalat bermata merahnya. Apabila dikacukkan dengan betina bermata merah, ia menghasilkan semua anak bermata merah, dan F<sub>2</sub> mereka ialah 3 merah : 1 putih, tetapi setiap lalat bermata putih ialah jantan. Beliau mencadangkan bahawa gen warna mata terletak pada X, yang tidak dipadankan oleh Y.</p>
      <p>Kacukan salingan menjelaskannya. Betina bermata putih (X<sup>w</sup>X<sup>w</sup>) × jantan bermata merah (X<sup>+</sup>Y), dalam rajah:</p>
      <table class="data">
        <tr><th></th><th>sperma X<sup>+</sup></th><th>sperma Y</th></tr>
        <tr><th>telur X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> anak perempuan bermata merah</td><td>X<sup>w</sup>Y anak lelaki bermata putih</td></tr>
      </table>
      <p>Anak perempuan mengambil X bapa mereka, anak lelaki mengambil X ibu mereka, jadi sifat itu berpindah secara “silang-menyilang” daripada ibu kepada anak lelaki. Seorang jantan mempunyai satu salinan bagi setiap gen X (dia <b>hemizigot</b>), jadi alel X resesif sentiasa ternyata padanya. Itulah sebabnya keadaan resesif terpaut-X seperti hemofilia A dan buta warna merah-hijau jauh lebih lazim pada lelaki.</p>
      <p>Kacukan salingan yang memberikan keputusan berbeza ialah tanda pautan seks. Pada 1916 Calvin Bridges memuktamadkan hujah itu: lalat luar biasa yang jarang ditemui dengan warna mata tidak dijangka mempunyai kromosom seks tidak normal seperti yang diramalkan teori itu.</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: "Xʷ Xʷ × X⁺ Y",
  },
  {
    kicker: '2.2', title: "Pautan dan rekombinasi", sub: "gen yang diwarisi bersama",
    body: `
      <p class="lede">Dua gen pada satu kromosom ialah gen <b>terpaut</b>. Gamet mendapatnya dalam gabungan yang diperoleh induknya, melainkan pindah silang di antara kedua-duanya dalam meiosis I menukarnya ke homolog yang satu lagi.</p>
      <p>Ambil seekor lalat yang mendapat <i>A B</i> daripada satu induk dan <i>a b</i> daripada induk yang lain: <b>gandingan</b> (cis), ditulis <i>A B</i>/<i>a b</i>. (<i>A b</i>/<i>a B</i> ialah <b>tolakan</b>, trans.) Kacukan uji dengan <i>a b</i>/<i>a b</i> menunjukkan setiap gametnya secara langsung. Dalam satu kacukan hipotesis:</p>
      <table class="data">
        <tr><th>gamet</th><th>anak</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>Gen tidak terpaut akan memberikan empat kelas dalam bilangan yang sama. Di sini kelas parental mendominasi, tanda pautan. <b>Frekuensi rekombinasi</b> ialah</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>Pandangan Sturtevant ialah pindah silang kira-kira sama berkemungkinan berlaku di mana-mana, jadi gen yang lebih jauh terpisah lebih kerap berekombinasi. Satu <b>unit peta</b>, atau <b>sentimorgan</b> (cM), ialah 1% rekombinasi: <i>A</i> dan <i>B</i> terpisah kira-kira ${Math.round(M.RF * 100)} cM.</p>
      <p>Rajah menjalankan ${M.LINK.events} meiosis, masing-masing dengan satu pindah silang pada tempat berbeza. Hanya yang berlaku di antara <i>A</i> dan <i>B</i> menghasilkan kromatid rekombinan.</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "Hanya pindah silang antara A dan B dikira",
  },
  {
    kicker: '2.3', title: "Kacukan uji tiga titik", sub: "susunan dan jarak serentak",
    body: `
      <p class="lede">Mengacukkan heterozigot tiga gen dengan resesif tiga gen menghasilkan lapan kelas anak, dan ia mendedahkan susunan gen serta jaraknya.</p>
      <table class="data">
        <tr><th>gamet (gen disenaraikan a, b, c)</th><th>anak</th><th>jenis</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. Parental:</b> dua kelas terbesar, <i>A B C</i> dan <i>a b c</i>. <b>2. Pindah silang berganda:</b> dua kelas terkecil, <i>A B c</i> dan <i>a b C</i>. Pindah silang berganda hanya menukar gen <b>tengah</b>, dan apabila dibandingkan dengan parental, <i>C</i> yang telah berpindah: susunannya ialah <i>A</i>–<i>C</i>–<i>B</i>.</p>
      <p><b>3. Jarak:</b> rekombinan bagi setiap sela ialah pindah silang tunggalnya ditambah pindah silang berganda, yang merekombinasi kedua-dua sela:</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>Jadi <i>A</i> dan <i>B</i> terpisah ${M.D_AB} cM. Mengira hanya rekombinan <i>A</i>–<i>B</i> secara langsung memberikan ${M.RF_AB}%: pindah silang berganda mengembalikan <i>A</i> dan <i>B</i> kepada gabungan parental dan tersembunyi.</p>
      <p><b>4. Interferens:</b> jika pindah silang dalam dua sela itu bebas, pindah silang berganda akan berjumlah ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)}. Yang diperhatikan ialah ${M.DCO}.</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>Satu pindah silang menjadikan satu lagi yang berdekatan kurang berkemungkinan. Interferens positif seperti ini ialah lumrah.</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: "Gen tengah berpindah dalam pindah silang berganda",
  },
  {
    kicker: '2.4', title: "Jarak peta dan had 50%", sub: "fungsi pemetaan",
    body: `
      <p class="lede">Frekuensi rekombinasi tidak pernah melebihi 50%, walau sejauh mana dua gen terpisah. Satu pindah silang hanya melibatkan dua daripada empat kromatid tetrad, dan dengan banyak pindah silang kedua-dua gen akhirnya teracak: separuh gamet parental, separuh rekombinan.</p>
      <p>Jarak peta ialah purata bilangan pindah silang antara dua gen bagi setiap kromatid, × 100. Bagi gen yang dekat, kedua-duanya sepadan. Bagi gen yang jauh, bilangan pindah silang yang genap memulihkan gabungan parental, dan rekombinasi ketinggalan di belakang jarak.</p>
      <p>Jika pindah silang berlaku secara bebas (tiada interferens), fungsi pemetaan Haldane mengaitkannya, dengan <i>d</i> dalam Morgan (1 M = 100 cM):</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>Rekombinasi terukur ${pct(M.HAL_R, 0)} menjadi</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>Itulah sebabnya peta dibina dengan menambah sela pendek, tidak pernah daripada satu sela panjang. Gen pada satu kromosom boleh terpisah lebih daripada 50 cM pada peta namun bergabung bebas seolah-olah tidak terpaut: ia masih <b>sinteni</b>, pada satu kromosom, yang hanya ditunjukkan oleh peta.</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: "Rekombinasi mendatar pada 50%",
  },
  {
    kicker: '2.5', title: "Memetakan gen manusia", sub: "Skor LOD",
    body: `
      <p class="lede">Keluarga manusia kecil, jadi pautan antara gen penyakit dan penanda ditimbang sebagai bukti: seberapa lebih berkemungkinankah anak-anak keluarga itu jika kedua-duanya terpaut pada pecahan rekombinasi θ berbanding jika tidak terpaut (θ = 0.5)?</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>bagi <i>n</i> meiosis bermaklumat yang <i>k</i> daripadanya rekombinan. Dalam keluarga pada rajah, ${M.LOD.k} daripada ${M.LOD.n} anak ialah rekombinan. Anggaran terbaik ialah θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta}, dengan</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>Data itu 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)} kali lebih berkemungkinan dengan pautan. Oleh sebab keluarga bebas mendarabkan kebolehjadiannya, skor LOD mereka <b>ditambah</b>. Mengikut konvensyen, jumlah 3 atau lebih (nisbah 1,000 kepada 1) dianggap sebagai bukti pautan, dan −2 atau kurang sebagai bukti menentang. Dua keluarga seperti ini memberikan ${f(2 * M.LOD_MAX)}, melepasi ambang.</p>
      <p>Pemetaan pautan dalam keluarga menemui gen bagi penyakit Huntington dan fibrosis sista pada 1980-an. Kajian perkaitan seluruh genom (bab 8) kini melakukan banyak kerja ini dalam populasi besar sebaliknya.</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: "Bukti pautan, dijumlahkan merentasi keluarga",
  },
];

export const PLATES = {
  xlGametes: { text: "Semua telur ibu membawa Xʷ (putih); sperma bapa membawa X⁺ (merah) atau Y (dakwat, pendek).", facts: () => [['eggs', 'Xʷ'], ['sperm', "X⁺ atau Y"]] },
  xlKids: { text: "Setiap anak perempuan mendapat X⁺ bapanya dan bermata merah; setiap anak lelaki mendapat Xʷ ibunya dan bermata putih.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)} daripada 4`], ['daughters', "semua merah"], ['sons', "semuanya putih"]] },
  linkChroms: { text: "Satu kromatid daripada setiap homolog lalat A B / a b. Pindah silang menukar segala-galanya di sebelah kanannya.", facts: () => [["A pada", `${M.LINK.A}`], ["B pada", `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: "Tempat pindah silang meiosis ini berlaku. Antara A dan B kromatid menjadi rekombinan (A b, a B); di luar itu, A dan B kekal bersama.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ["pindah silang pada", f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: "Kiraan berjalan. Dalam jangka panjang, bahagian rekombinan ialah pecahan kromosom antara gen itu.", facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ["bahagian dijangka", pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: "Dua homolog heterozigot tiga gen, dengan A, C dan B dalam susunan sebenar. Rajah menunjukkan tiada pindah silang, satu pada setiap sela, dan kedua-duanya.", facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', "A – C – B"]] },
  threeBars: { text: "Lapan kelas kacukan uji. Biru: parental. Putih: pindah silang tunggal. Merah: pindah silang berganda, yang paling jarang.", facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: "Fungsi pemetaan Haldane: rekombinasi melawan jarak peta apabila pindah silang bebas. Ia mendatar menghampiri 50%.", facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: "r = d: rekombinasi jika setiap pindah silang kelihatan. Gen yang dekat mengikutinya; gen yang jauh jatuh jauh di bawahnya.", facts: () => [["30% rekombinasi", `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: "Skor LOD bagi satu keluarga dengan 1 rekombinan daripada 10 meiosis, pada setiap nilai θ.", facts: () => [["θ puncak", `${M.LOD.theta}`], ["LOD puncak", f(M.LOD_MAX)]] },
  lodTwo: { text: "Dua keluarga bebas yang sejenis: skor LOD mereka bertambah, dan puncaknya melepasi 3.", facts: () => [["LOD puncak", f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};

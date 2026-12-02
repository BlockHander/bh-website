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
    kicker: "Bab 1", title: "Pewarisan Mendel", sub: "segregasi, pengasingan bebas dan kebarangkalian",
    body: `
      <p class="lede">Gen wujud berpasangan, dan ibu bapa mewariskan satu daripada setiap pasangan secara rawak. Hampir semua yang ada dalam bab ini mengikut daripada satu ayat itu dan petua kebarangkalian.</p>
      <p>Gregor Mendel merungkainya daripada kacang pea taman. Beliau menerbitkan hasilnya pada 1866, dan ia diabaikan sehingga tiga ahli botani, Hugo de Vries, Carl Correns dan Erich von Tschermak, menemui corak yang sama pada 1900.</p>
      <p>Bab ini bermula dengan satu gen, kemudian dua, kemudian sebarang bilangan, dan menunjukkan cara meramalkan sesuatu kacukan dan menguji ramalan dengan kiraan. Kemudian ia beralih kepada gen yang alelnya bercampur, membunuh atau menyembunyikan satu sama lain, dan kepada membaca pewarisan daripada salasilah keluarga.</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '1.1', title: "Hukum segregasi", sub: "satu alel daripada setiap induk",
    body: `
      <p class="lede">Mendel mengacukkan kacang pea baka tulen berbiji bulat dengan yang berbiji berkedut. Setiap biji F<sub>1</sub> bulat. Apabila tumbuhan F<sub>1</sub> mendebungakan sendiri, F<sub>2</sub> ialah kira-kira 3 bulat : 1 berkedut. Beliau melihat perkara yang sama bagi kesemua tujuh sifat yang dikajinya:</p>
      <table class="data">
        <tr><th>sifat</th><th>dominan</th><th>resesif</th><th>nisbah</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>kesemua tujuh</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>Penjelasan beliau: setiap tumbuhan membawa dua salinan satu faktor baka, yang kini dipanggil <b>gen</b>, dan salinan itu boleh berbeza. Versi-versi itu ialah <b>alel</b>: <i>R</i> (bulat) dan <i>r</i> (berkedut). Dua alel sesebuah tumbuhan <b>bersegregasi</b> ke dalam gamet yang berlainan, jadi tumbuhan <i>Rr</i> menghasilkan gamet <i>R</i> dan <i>r</i> dalam bilangan yang sama. Gamet bergabung secara rawak.</p>
      <p>Petak dalam rajah ialah <b>petak Punnett</b>: ovum di sisi, sperma di bahagian atas, dan setiap sel ialah satu persenyawaan yang sama berkemungkinan. Genotip keluar sebagai 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>. Oleh sebab <i>R</i> <b>dominan</b>, <i>RR</i> dan <i>Rr</i> kelihatan sama, dan fenotipnya 3 : 1.</p>
      <p>Biji bulat boleh jadi <i>RR</i> atau <i>Rr</i>. <b>Kacukan uji</b> dengan <i>rr</i> yang resesif membezakannya: <i>RR</i> × <i>rr</i> menghasilkan semuanya bulat, <i>Rr</i> × <i>rr</i> menghasilkan 1 bulat : 1 berkedut.</p>
      <p>Asas fizikalnya ialah meiosis: dua alel terletak pada dua ahli sepasang kromosom homolog, yang menuju ke gamet berlainan dalam meiosis I.</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: "Kacukan monohibrid",
  },
  {
    kicker: '1.2', title: "Pengasingan bebas", sub: "kaedah cabang",
    body: `
      <p class="lede">Gen pada kromosom yang berlainan terasing secara bebas: alel mana satu gen yang diterima gamet tidak menentukan alel mana gen yang lain yang diterimanya.</p>
      <p>Jadi kacukan dua gen ialah dua kacukan satu gen serentak, dan kebarangkalian didarab. Dalam <i>Aa Bb</i> × <i>Aa Bb</i>, P(<i>A</i>_) = 3/4 dan P(<i>B</i>_) = 3/4, maka</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>dan empat fenotip itu berada dalam nisbah 9 : 3 : 3 : 1. Rajah melukiskan ini sebagai <b>gambar rajah cabang</b>: satu persimpangan bagi setiap gen, setiap cabang diberi pemberat kebarangkaliannya, dan kebarangkalian sehelai daun ialah hasil darab sepanjang lorongnya.</p>
      <p>Kaedah ini boleh diperluas apabila petak Punnett tidak boleh. Bagi tiga gen, <i>Aa Bb Cc</i> × <i>Aa Bb Cc</i>:</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>gen heterozigot pada kedua-dua induk</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>jenis gamet</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>genotip dalam zuriat</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>fenotip (dominan lengkap)</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>sel dalam petak Punnett</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>Dua petua melakukan semua kerja. <b>Petua darab</b>: bagi peristiwa bebas, P(A dan B) = P(A) P(B). <b>Petua tambah</b>: bagi peristiwa saling eksklusif, P(A atau B) = P(A) + P(B). Peluang mendapat heterozigot daripada <i>Aa</i> × <i>Aa</i> ialah 1/4 + 1/4 = 1/2: <i>A</i> daripada ovum dan <i>a</i> daripada sperma, atau sebaliknya.</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: "Kebarangkalian didarab sepanjang satu cabang",
  },
  {
    kicker: '1.3', title: "Binomial", sub: "berapa orang dalam satu keluarga",
    body: `
      <p class="lede">Dua pembawa satu keadaan resesif mempunyai peluang 1/4 bahawa setiap anak terjejas, secara bebas. Apakah peluang bahawa tepat dua daripada empat anak mereka terjejas?</p>
      <p>Satu susunan, katakan terjejas, terjejas, tidak terjejas, tidak terjejas, mempunyai kebarangkalian (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256. Tetapi dua anak yang terjejas itu boleh jadi mana-mana dua daripada empat, dan terdapat C(4, 2) = 6 susunan sedemikian, semuanya saling eksklusif:</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>Secara amnya, jika setiap satu daripada <i>n</i> percubaan bebas berjaya dengan kebarangkalian <i>p</i>,</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>terjejas daripada 4</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>kebarangkalian (/256)</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>Kelima-lima peluang itu berjumlah 1. Keluarga yang paling mungkin mempunyai seorang anak terjejas, bukan 4 × 1/4 = 1 yang “dijangka”: nisbah menerangkan bilangan besar, dan keluarga empat anak itu kecil.</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: "Keluarga empat anak, mengikut bilangan yang terjejas",
  },
  {
    kicker: '1.4', title: "Menguji suatu nisbah", sub: "ujian kebagusan penyuaian khi kuasa dua",
    body: `
      <p class="lede">Kiraan tidak pernah sepadan tepat dengan nisbah. <b>Ujian khi kuasa dua</b> menanyakan sama ada perbezaan itu cukup kecil untuk menjadi kebetulan.</p>
      <p>F<sub>2</sub> dihibrid Mendel mempunyai ${M.NTOT} biji benih. Hipotesis nol ialah gen terasing secara bebas, jadi kelas-kelas itu sepatutnya 9 : 3 : 3 : 1, dan kiraan dijangka bagi sesuatu kelas ialah ${M.NTOT} kali pecahannya:</p>
      <table class="data">
        <tr><th>kelas</th><th>cerapan <i>o</i></th><th>dijangka <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>Terdapat 4 kelas, jadi <b>darjah kebebasan</b> = 4 − 1 = ${M.DF}. Nilai genting bagi df = 3 pada <i>p</i> = 0.05 ialah ${M.CRIT[3]}. Di sini χ² jauh di bawahnya (<i>p</i> ≈ ${f(M.P_VALUE)}): kita gagal menolak pengasingan bebas.</p>
      <p>Dua perkara perlu diberi perhatian. Ujian ini menggunakan <b>kiraan</b>, bukan peratusan, kerana peratusan yang sama daripada lebih banyak biji benih ialah bukti yang lebih kuat. Dan ia memerlukan setiap kiraan dijangka sekurang-kurangnya kira-kira 5.</p>
      <p>χ² yang besar bermakna data tidak sepadan; ia tidak menyatakan sebabnya. Gen berpaut (bab 2), alel maut, atau biji benih yang mati tidak sekata semuanya boleh menaikkannya.</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: "Cerapan berbanding jangkaan",
  },
  {
    kicker: '1.5', title: "Dominan dan pengecualiannya", sub: "bercampur, kedua-duanya, dan kematian",
    body: `
      <p class="lede">Dominan ialah hubungan antara kesan dua alel terhadap fenotip, bukan sifat sesuatu alel. Tujuh sifat Mendel kebetulan menunjukkan dominan lengkap.</p>
      <p><b>Dominan tidak lengkap:</b> heterozigot berada di antara. Bunga snapdragon merah (<i>C</i><sup>R</sup><i>C</i><sup>R</sup>) dikacukkan dengan putih (<i>C</i><sup>W</sup><i>C</i><sup>W</sup>) menghasilkan merah jambu, dan merah jambu × merah jambu menghasilkan 1 merah : 2 merah jambu : 1 putih. Nisbah fenotip ialah nisbah genotip, kerana setiap genotip kelihatan berbeza. Satu alel <i>C</i><sup>R</sup> menghasilkan separuh jumlah pigmen berbanding dua.</p>
      <p><b>Kodominan:</b> heterozigot menunjukkan kedua-duanya. Dalam kumpulan darah ABO, <i>I</i><sup>A</sup> dan <i>I</i><sup>B</sup> masing-masing meletakkan gulanya sendiri pada sel darah merah, jadi <i>I</i><sup>A</sup><i>I</i><sup>B</sup> ialah jenis AB, dan kedua-duanya dominan terhadap <i>i</i>. Tiga alel memberi ${M.genotypeCount(3)} genotip tetapi ${M.ABO.phenotypes} fenotip (A, B, AB, O). Dengan <i>n</i> alel bagi sesuatu gen, terdapat <i>n</i>(<i>n</i> + 1)/2 genotip.</p>
      <p><b>Alel maut:</b> pada 1905, Lucien Cuénot mendapati bahawa tikus kuning yang dikacukkan sesama sendiri menghasilkan anak kuning dan bukan kuning dalam nisbah 2 : 1, tidak pernah 3 : 1, dan tiada barisan kuning baka tulen. Alel kuning <i>A</i><sup>Y</sup> (ditulis <i>Y</i> dalam rajah) dominan bagi warna bulu tetapi resesif bagi kematian: embrio <i>YY</i> mati, menyingkirkan 1/4 yang sepatutnya <i>YY</i>.</p>
      <p>Setiap satu ini mengubah nisbah, dan masing-masing masih bersifat Mendel: alel bersegregasi seperti biasa, hanya fenotipnya yang berbeza.</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: "Snapdragon merah jambu dan tikus yang hilang",
  },
  {
    kicker: '1.6', title: "Epistasis", sub: "satu gen menyembunyikan gen lain",
    body: `
      <p class="lede">Apabila dua gen bertindak dalam satu lintasan, satu gen boleh menyembunyikan kesan gen yang lain. Ini ialah <b>epistasis</b>, dan ia menyusun 16 petak kacukan dihibrid kepada kelas yang lebih sedikit.</p>
      <p>Dalam rajah, 16 petak <i>Aa Bb</i> × <i>Aa Bb</i> kekal sama; hanya petua yang menukar genotip kepada fenotip berubah.</p>
      <table class="data">
        <tr><th>interaksi</th><th>contoh</th><th>nisbah</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>Epistasis resesif:</b> pada anjing Labrador retriever, <i>B</i> (hitam) dominan terhadap <i>b</i> (coklat), tetapi anjing <i>ee</i> tidak boleh meletakkan pigmen gelap dalam bulunya dan berwarna kuning walau apa pun gen <i>B</i>-nya. 3 <i>B</i>_<i>ee</i> dan 1 <i>bbee</i> bergabung: 9 : 3 : 4.</p>
      <p><b>Epistasis resesif berganda:</b> dua gen masing-masing menghasilkan satu enzim dalam satu lintasan menuju pigmen ungu. Salah satu yang homozigot resesif memutuskan lintasan itu, jadi hanya <i>C</i>_<i>P</i>_ berwarna ungu: 9 : 7. Bateson dan Punnett mengacukkan dua kacang manis putih dan memperoleh tumbuhan F<sub>1</sub> berwarna ungu, kerana setiap induk rosak pada langkah yang berbeza.</p>
      <p><b>Epistasis dominan:</b> dalam skuasy musim panas, <i>W</i> yang dominan menghasilkan buah putih walau apa pun gen yang lain; dalam tumbuhan <i>ww</i>, <i>Y</i>_ berwarna kuning dan <i>yy</i> hijau: 12 : 3 : 1.</p>
      <p>Nisbah yang diubah suai ialah petunjuk tentang sesuatu lintasan: 9 : 7 bermakna dua langkah dalam satu garisan, mana-mana satu boleh gagal.</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: "Enam belas petak, empat nisbah",
  },
  {
    kicker: '1.7', title: "Silsilah", sub: "pewarisan dibaca daripada sebuah keluarga",
    body: `
      <p class="lede">Kacukan manusia tidak boleh direka, jadi ahli genetik membaca <b>silsilah</b> sesebuah keluarga: petak untuk lelaki, bulatan untuk perempuan, simbol berwarna penuh untuk orang yang terjejas, generasi dalam angka Rom.</p>
      <table class="data">
        <tr><th>corak</th><th>tanda</th></tr>
        <tr><td>autosom resesif</td><td>anak terjejas daripada ibu bapa yang tidak terjejas; melangkau generasi; kedua-dua jantina sama</td></tr>
        <tr><td>autosom dominan</td><td>setiap orang yang terjejas mempunyai ibu atau bapa yang terjejas; kira-kira separuh anak kepada ibu atau bapa yang terjejas turut terjejas</td></tr>
        <tr><td>resesif terpaut-X</td><td>kebanyakannya lelaki, berkait melalui ibu yang tidak terjejas; tidak pernah daripada bapa kepada anak lelaki</td></tr>
        <tr><td>dominan terpaut-X</td><td>bapa yang terjejas mewariskannya kepada setiap anak perempuan dan tiada anak lelaki</td></tr>
      </table>
      <p>Dalam rajah, II-1 terjejas walaupun ibu bapanya tidak: sifat itu resesif dan kedua-dua ibu bapa ialah <i>Aa</i>. Kakaknya II-2 tidak terjejas, jadi dia bukan <i>aa</i>. Daripada tiga kemungkinan sama berkemungkinan yang tinggal, <i>AA</i>, <i>Aa</i>, <i>aA</i>, dua menjadikannya pembawa:</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>Pasangannya ialah pembawa yang diketahui. Supaya anak mereka terjejas, dia mesti pembawa dan kedua-duanya mesti mewariskan <i>a</i>:</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>Dua penambahbaikan penting dalam keluarga sebenar. <b>Penembusan</b> ialah pecahan orang dengan sesuatu genotip yang menunjukkan fenotip itu sama sekali; alel dominan dengan penembusan 80% boleh kelihatan melangkau satu generasi. <b>Kebolehekspresan</b> ialah betapa kuat ia ditunjukkan oleh mereka yang menunjukkannya.</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: "Peta salasilah autosom resesif",
  },
];

export const PLATES = {
  monoGametes: { text: "Gamet tumbuhan Rr, ovum di sisi dan sperma di bahagian atas: separuh membawa R (merah, dominan), separuh r (putih).", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Setiap sel ialah satu persenyawaan, sama berkemungkinan: satu alel daripada ovum, satu daripada sperma.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)} daripada 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "Zuriat: biji RR dan Rr bulat, rr berkedut.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: "Satu persimpangan bagi setiap gen. Persimpangan A terbahagi kepada 3/4 A_ dan 1/4 aa; setiap cabangnya kemudian terbahagi dengan cara yang sama bagi B, secara bebas.", facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', "gen pada kromosom yang berlainan"]] },
  leaves: { text: "Kebarangkalian setiap daun ialah hasil darab sepanjang lorongnya, dalam per enam belas.", facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: "Peluang bahawa k daripada 4 anak terjejas apabila setiap seorang terjejas dengan kebarangkalian 1/4.", facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: "Tepat dua daripada empat: setiap susunan mempunyai kebarangkalian (1/4)²(3/4)² = 9/256, dan enam susunan itu berganti-ganti di atas graf.", facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: "Kiraan Mendel bagi empat kelas biji benih, dikira masuk semasa rajah berjalan.", facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: "Apa yang diramalkan oleh 9 : 3 : 3 : 1 bagi bilangan biji benih yang sama.", facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: "χ² bertambah dengan kiraan, dilukis mengikut skala berbanding nilai genting bagi df = 3 pada p = 0.05.", facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [["χ² setakat ini", f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ["χ² akhir", f(M.CHI2, 3)], ["nilai genting", `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: "F₂ snapdragon merah × putih. Heterozigot merah jambu menghasilkan separuh pigmen; setiap genotip mempunyai warnanya sendiri.", facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: "Tikus Yy × Yy. Suku YY mati sebagai embrio, jadi anak yang dilahirkan ialah 2 kuning : 1 bukan kuning.", facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ["kuning dilahirkan", '2/3'], ["bukan kuning dilahirkan", '1/3']] },
  epiGrid: { text: "16 genotip kacukan dihibrid. Ia tidak pernah berubah; petua yang menyusunnya kepada fenotip yang berubah.", facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: "Berapa banyak daripada 16 petak jatuh dalam setiap fenotip di bawah petua semasa.", facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: "Dua ibu bapa tidak terjejas dengan seorang anak lelaki terjejas: kedua-duanya mesti pembawa, jadi sifat itu resesif.", facts: () => [["I-1, I-2", "Aa"], ['II-1', 'aa'], ['II-2', "AA atau Aa"]] },
  pedRisk: { text: "Peluang anak mereka ialah aa: II-2 mesti pembawa (2/3), dan kedua-dua ibu bapa mesti mewariskan a (1/4).", facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};

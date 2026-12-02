// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Topic numbers follow the 2025 AP Biology framework (Unit 7).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), pc = x => `${Math.round(x * 100)}%`;
const Mo = M.MOTH, Dr = M.DRUG, A = M.ART;
const smallFix = M.DRIFT_SMALL.map(M.fixedAt), smallEnd = M.DRIFT_SMALL.map(l => l[M.DRIFT.gens]);
const largeEnd = M.DRIFT_LARGE.map(l => l[M.DRIFT.gens]);
const hx = M.hw(M.HWX_P), hc = M.hw(M.HWC_P);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Pemilihan semula jadi", sub: "bagaimana populasi berubah merentasi generasi",
    body: `
      <p class="lede">Suatu populasi berevolusi apabila komposisi genetiknya berubah dari satu generasi ke generasi seterusnya. Pemilihan semula jadi ialah perubahan yang datang daripada sesetengah sifat boleh diwarisi yang meninggalkan lebih banyak anak berbanding yang lain.</p>
      <p>Dalam rajah, rama-rama hinggap pada kulit kayu yang digelapkan oleh jelaga. Burung mudah menjumpai rama-rama berwarna cerah lalu memakannya; yang gelap sukar dilihat. Yang terselamat membiak, dan anak mereka serupa dengan mereka. Generasi demi generasi, bentuk gelap tersebar: ${M.MOTHS[0].n} daripada ${Mo.n} rama-rama pada permulaan, ${M.MOTHS[Mo.gens].n} selepas ${Mo.gens} generasi.</p>
      <p>Tiada rama-rama yang berubah warna. Pemilihan bertindak ke atas individu, tetapi <b>populasi</b> yang berevolusi.</p>
      <p>Bab ini merangkumi cara pemilihan berfungsi dan apa yang dikenainya, daya lain yang mengubah frekuensi alel (hanyutan, aliran gen, mutasi), model Hardy–Weinberg bagi populasi yang tidak berevolusi, bukti evolusi dan asal usul ssepunya, cara pokok perhubungan dibaca, cara spesies baharu terbentuk, dan bagaimana hidupan mungkin bermula.</p>`,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: "Rama-rama pada kulit kayu gelap",
  },
  {
    kicker: '7.1', title: "Pengenalan kepada pemilihan semula jadi", sub: "variasi, pewarisan, pengeluaran berlebihan, kejayaan berbeza",
    body: `
      <p class="lede">Pemilihan semula jadi terhasil daripada empat pemerhatian tentang mana-mana populasi.</p>
      <table class="data">
        <tr><th>1</th><td>Individu <b>berbeza</b> dalam sifat mereka.</td></tr>
        <tr><th>2</th><td>Sebahagian variasi itu <b>boleh diwarisi</b>: diturunkan daripada induk kepada anak melalui gen.</td></tr>
        <tr><th>3</th><td>Lebih banyak anak dihasilkan daripada yang mampu hidup, maka individu <b>bersaing</b> untuk sumber yang terhad.</td></tr>
        <tr><th>4</th><td>Mereka yang sifat boleh diwarisinya lebih sesuai dengan persekitaran akan hidup dan membiak lebih banyak.</td></tr>
      </table>
      <p>Jadi sifat boleh diwarisi yang diutamakan menjadi lebih biasa pada generasi seterusnya. <b>Persekitaran</b> menentukan sifat yang diutamakan, dan apabila ia berubah, arah pemilihan turut berubah.</p>
      <p><b>Rama-rama berbintik.</b> Di England yang berindustri, jelaga menggelapkan batang pokok dan bentuk gelap menjadi biasa. Apabila pencemaran udara dikurangkan, batang pokok menjadi cerah dan bentuk cerah kembali.</p>
      <p><b>Satu model.</b> Biarkan burung memakan ${pc(Mo.s)} rama-rama cerah setiap generasi dan tiada yang gelap. Jika pecahan <i>f</i> ialah gelap, pecahan gelap dalam kalangan yang terselamat ialah</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>generasi</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>gelap, dijangka</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>gelap, dalam rajah</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>Pemilihan tidak rawak, tetapi variasi yang disusunnya timbul melalui mutasi rawak. Seekor rama-rama tidak boleh menjadi gelap hanya kerana gelap akan membantu.</p>`,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: "Bentuk gelap merebak",
  },
  {
    kicker: '7.2', title: "Pemilihan semula jadi bertindak ke atas fenotip", sub: "pemilihan terarah, penstabilan dan pengganggu",
    body: `
      <p class="lede">Pemilihan bertindak ke atas <b>fenotip</b>, iaitu sifat yang ditunjukkan organisma, dan melaluinya ke atas gen yang menghasilkannya. Tekanannya datang daripada persekitaran: pemangsa, iklim, makanan, penyakit, pesaing.</p>
      <p>Dalam setiap panel, kelabu ialah taburan sifat sebelum pemilihan, biru ialah sejauh mana setiap nilai sifat hidup dan membiak, dan merah ialah populasi selepas ${M.SEL.gens} generasi.</p>
      <table class="data">
        <tr><th>pemilihan</th><th>mengutamakan</th><th>populasi</th></tr>
        <tr><td><b>terarah</b></td><td>satu ekstrem</td><td>min beralih ke arahnya</td></tr>
        <tr><td><b>penstabilan</b></td><td>bahagian tengah</td><td>variasi menyempit</td></tr>
        <tr><td><b>pengganggu</b></td><td>kedua-dua ekstrem</td><td>berpecah kepada dua bentuk</td></tr>
      </table>
      <p><b>Terarah.</b> Selepas kemarau di Galápagos meninggalkan terutamanya biji yang besar dan keras, burung kutilang tanah dengan paruh yang lebih dalam hidup lebih baik, dan purata kedalaman paruh generasi seterusnya lebih besar.</p>
      <p><b>Penstabilan.</b> Bayi manusia yang berat lahirnya sangat rendah atau sangat tinggi secara sejarah kurang terselamat berbanding yang berat sederhana.</p>
      <p><b>Pengganggu.</b> Pada sejenis burung kutilang Afrika, burung berparuh kecil memakan biji lembut dan burung berparuh besar memecahkan biji keras; paruh sederhana tidak baik untuk kedua-duanya.</p>
      <p><b>Pemilihan seksual</b> mengutamakan sifat yang memenangi pasangan, seperti ekor burung merak, walaupun ia menyukarkan kemandirian.</p>`,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: "Tiga cara membentuk semula populasi",
  },
  {
    kicker: '7.3', title: "Pemilihan buatan", sub: "manusia memilih yang membiak",
    body: `
      <p class="lede">Dalam <b>pemilihan buatan</b>, manusia menentukan individu yang membiak, memilih sifat yang mereka mahu. Mekanismenya sama seperti pemilihan semula jadi; agen pemilihnya ialah manusia.</p>
      <p>Seorang pembiak menyimpan ${pc(A.keep)} tertinggi daripada suatu tanaman sebagai induk setiap generasi. Pada generasi 0 tanaman itu purata ${A.m0} cm; setiap tumbuhan yang disimpan sekurang-kurangnya ${M.artCut(0).toFixed(1)} cm, dan tumbuhan yang disimpan purata ${(A.m0 + M.ART_GAIN).toFixed(1)} cm. Anak mereka purata ${M.ART_MEAN[1].toFixed(1)} cm: lebih tinggi, tetapi kurang tinggi berbanding induk mereka, kerana sebahagian variasi ketinggian datang daripada tanah dan air, bukan gen.</p>
      <table class="data">
        <tr><th>generasi</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>min ketinggian (cm)</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>Pemilihan hanya menyusun variasi yang sedia ada dan boleh diwarisi.</p>
      <p><b>Satu spesies liar, banyak tanaman.</b> Sawi liar, <i>Brassica oleracea</i>, dibiakkan menjadi:</p>
      <table class="data">
        <tr><th>dipilih untuk</th><th>tanaman</th></tr>
        <tr><td>daun</td><td>kale</td></tr>
        <tr><td>tunas hujung</td><td>kubis</td></tr>
        <tr><td>tunas sisi</td><td>kubis Brussels</td></tr>
        <tr><td>bunga dan batang</td><td>brokoli</td></tr>
        <tr><td>batang</td><td>kohlrabi</td></tr>
      </table>
      <p>Baka anjing, yang semuanya berasal daripada serigala, ialah satu lagi contoh. Perbezaan besar mereka timbul dalam beberapa ribu tahun.</p>`,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: "Membiak daripada satu perlima yang tertinggi",
  },
  {
    kicker: '7.4', title: "Genetik populasi", sub: "hanyutan, kesesakan, pengasas dan aliran gen",
    body: `
      <p class="lede">Evolusi ialah perubahan dalam <b>frekuensi alel</b> sesuatu populasi. Pemilihan semula jadi ialah satu punca; peluang rawak, migrasi dan mutasi ialah punca lain.</p>
      <p><b>Mutasi</b> ialah sumber alel baharu; ia ialah bahan mentah bagi semua punca yang lain.</p>
      <p><b>Hanyutan genetik</b> ialah perubahan rawak dalam frekuensi alel dari satu generasi ke generasi berikutnya, kerana individu yang membiak sebahagiannya ditentukan secara kebetulan. Ia paling kuat dalam populasi kecil. Dalam rajah, setiap populasi bermula pada <i>p</i> = ${M.DRIFT.p0}:</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>alel hilang atau tetap menjelang generasi ${M.DRIFT.gens}</td><td>${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)} daripada ${M.DRIFT.lines}</td><td>${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)} daripada ${M.DRIFT.lines}</td></tr>
        <tr><td><i>p</i> pada generasi ${M.DRIFT.gens}</td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))} hingga ${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>Hanyutan tidak mengambil kira kecergasan: alel yang memudaratkan boleh menjadi tetap dan alel yang berguna boleh hilang. Ia mengurangkan variasi genetik dalam populasi.</p>
      <p>Dua kes hanyutan. <b>Kesesakan</b>: bencana atau pemburuan berlebihan mengurangkan populasi kepada beberapa individu yang terselamat, yang alelnya mungkin tidak mewakili populasi asal. <b>Kesan pengasas</b>: beberapa individu menduduki tempat baharu, dan populasi baharu itu hanya membawa alel mereka.</p>
      <p><b>Aliran gen</b> ialah pergerakan alel antara populasi melalui individu atau gamet yang berhijrah. Ia menjadikan populasi lebih serupa.</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: "Hanyutan dalam populasi kecil dan besar",
  },
  {
    kicker: '7.5', title: "Keseimbangan Hardy–Weinberg", sub: "populasi yang tidak berevolusi",
    body: `
      <p class="lede">Bagi gen dengan dua alel, biar <i>p</i> ialah frekuensi <i>A</i> dan <i>q</i> frekuensi <i>a</i>. Maka</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>Jika gamet bergabung secara rawak, anak <i>AA</i> memerlukan <i>A</i> daripada kedua-dua induk, kebarangkalian <i>p</i>²; <i>aa</i>, <i>q</i>²; <i>Aa</i>, <i>pq</i> dalam dua cara, 2<i>pq</i>. Itulah petak dalam rajah. Frekuensi alel kekal tidak berubah, generasi demi generasi, jika lima syarat dipenuhi:</p>
      <table class="data">
        <tr><td>populasi besar</td><td>tiada hanyutan</td></tr>
        <tr><td>tiada migrasi</td><td>tiada aliran gen</td></tr>
        <tr><td>tiada mutasi</td><td>tiada alel baharu</td></tr>
        <tr><td>mengawan secara rawak</td><td>tiada pilihan pasangan</td></tr>
        <tr><td>tiada pemilihan semula jadi</td><td>kecergasan sama</td></tr>
      </table>
      <p>Populasi sebenar jarang memenuhi kesemua lima. Persamaan ini ialah model nol: populasi yang menyimpang daripadanya sedang berevolusi.</p>
      <p><b>Contoh.</b> Bunga putih ialah resesif. Dalam populasi yang berada dalam keseimbangan, ${M.HWX.white} daripada ${M.HWX.n} tumbuhan berwarna putih:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>Jadi kira-kira ${Math.round(hx.Aa * M.HWX.n)} daripada ${M.HWX.n} tumbuhan berwarna ungu tetapi membawa alel putih, dan ${Math.round(hx.AA * M.HWX.n)} ialah <i>AA</i>. Sentiasa mulakan daripada <i>q</i>²: fenotip resesif ialah satu-satunya genotip yang dapat dilihat secara langsung.</p>
      <p><b>Satu ujian.</b> Satu pengiraan mendapati ${M.HWC.AA} <i>AA</i>, ${M.HWC.Aa} <i>Aa</i>, ${M.HWC.aa} <i>aa</i>. Maka <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)}, dan keseimbangan meramalkan ${Math.round(hc.AA * M.HWC_N)}, ${Math.round(hc.Aa * M.HWC_N)}, ${Math.round(hc.aa * M.HWC_N)}. Heterozigot terlalu sedikit: sesuatu, seperti perkahwinan tidak rawak, sedang bertindak. Ujian khi kuasa dua menunjukkan sama ada sesuatu jurang lebih besar daripada kebetulan.</p>`,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: "p² + 2pq + q² = 1",
  },
  {
    kicker: '7.6', title: "Bukti evolusi", sub: "fosil, anatomi, molekul dan geografi",
    body: `
      <p class="lede">Evolusi disokong oleh beberapa jenis bukti bebas yang bersetuju antara satu sama lain.</p>
      <p><b>Struktur homolog</b> berkongsi asal usul tetapi mungkin berbeza fungsi. Dalam rajah, anggota depan manusia, kucing, ikan paus dan kelawar dibina daripada tulang yang sama dalam susunan yang sama: satu tulang lengan atas, dua tulang lengan bawah, tulang pergelangan, lima jari. Ia serupa kerana diwarisi daripada nenek moyang ssepunya, bukan kerana tugasnya serupa.</p>
      <p><b>Struktur analog</b> melakukan tugas yang serupa tetapi berevolusi secara bebas: sayap burung dan serangga. Itulah <b>evolusi menumpu</b>, dan ia bukan bukti hubungan rapat.</p>
      <p><b>Struktur vestigial</b> ialah sisa kecil struktur yang berfungsi pada nenek moyang, seperti tulang pinggul kecil pada ikan paus.</p>
      <p><b>Fosil.</b> Lapisan batuan yang lebih dalam lazimnya lebih tua, dan fosilnya menunjukkan perubahan dari semasa ke semasa. <b>Penarikhan radiometrik</b> memberi umur mutlak. Kalium-40 mempunyai separuh hayat ${M.K40.half} bilion tahun; batuan yang masih mempunyai ${pc(M.K40.left)} kalium-40 telah melalui ${Math.log2(1 / M.K40.left)} separuh hayat, jadi umurnya kira-kira ${M.K40_AGE} bilion tahun.</p>
      <p><b>Bukti molekul.</b> Semakin serupa jujukan DNA dan protein dua spesies, semakin baru mereka berkongsi nenek moyang. Sitokrom c manusia dan cimpanzi, protein dalam rantai pengangkutan elektron, adalah sama dalam jujukan asid aminonya.</p>
      <p><b>Biogeografi.</b> Spesies pulau paling menyerupai spesies tanah besar yang terdekat, seperti di Galápagos.</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: "Satu set tulang, empat kegunaan",
  },
  {
    kicker: '7.7', title: "Nenek moyang ssepunya", sub: "apa yang dikongsi oleh setiap sel hidup",
    body: `
      <p class="lede">Ciri yang dikongsi oleh semua benda hidup paling baik dijelaskan oleh keturunan daripada nenek moyang sepunya.</p>
      <p><b>Ketiga-tiga domain</b> (Bacteria, Archaea, Eukarya) berkongsi:</p>
      <table class="data">
        <tr><td>DNA dan RNA</td><td>membawa maklumat genetik</td></tr>
        <tr><td>kod genetik</td><td>kodon yang sama menentukan asid amino yang sama, dengan sedikit pengecualian</td></tr>
        <tr><td>ribosom</td><td>menterjemahkan mRNA kepada protein</td></tr>
        <tr><td>lintasan metabolik teras</td><td>glikolisis, contohnya</td></tr>
        <tr><td>membran plasma</td><td>dwilapisan fosfolipid</td></tr>
      </table>
      <p>Itulah sebabnya gen manusia yang diletakkan dalam bakteria boleh diterjemahkan menjadi protein manusia.</p>
      <p><b>Semua eukariot</b> juga berkongsi ciri yang tiada pada bakteria, bukti bahawa mereka berasal daripada satu nenek moyang eukariot:</p>
      <table class="data">
        <tr><td>organel berbungkus membran</td><td>nukleus, mitokondria</td></tr>
        <tr><td>kromosom linear</td><td>bakteria mempunyai satu kromosom membulat</td></tr>
        <tr><td>gen yang mengandungi intron</td><td>dibuang daripada RNA sebelum translasi</td></tr>
      </table>
      <p>Dalam rajah, denyutan merah mengalir daripada satu nenek moyang ke setiap sel: ribosom dan kod yang dibacanya diwarisi, bukan dicipta tiga kali.</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: "Tiga sel, satu nenek moyang",
  },
  {
    kicker: '7.8', title: "Evolusi yang berterusan", sub: "rintangan, berevolusi di depan mata kita",
    body: `
      <p class="lede">Semua spesies terus berevolusi. Ia dapat dilihat dalam beberapa tahun apabila generasinya pendek dan pemilihannya kuat.</p>
      <p><b>Rintangan antibiotik.</b> Satu kultur mengandungi ${M.BUGS[0].n} sel rintang daripada ${Dr.n}. Setiap rawatan membunuh ${pc(Dr.kill)} sel yang rentan dan tiada sel yang rintang; yang terselamat membahagi dan memenuhi semula piring kultur.</p>
      <table class="data">
        <tr><th>pusingan</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>rintang, dijangka</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>rintang, dalam rajah</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>Antibiotik tidak menyebabkan rintangan. Alel rintangan muncul lebih awal melalui mutasi rawak; ubat itu memilihnya dengan membunuh yang lain.</p>
      <p>Perkara yang sama berlaku pada serangga dan racun serangga, rumpai dan racun rumpai, sel tumor dan kemoterapi, serta HIV dan ubat antivirus. Influenza berubah begitu pantas sehingga vaksin dibuat semula setiap tahun. Patogen yang berevolusi untuk menjangkiti perumah baharu menyebabkan <b>penyakit baru muncul</b>.</p>
      <p>Rekod fosil dan genom merekodkan perubahan berterusan yang sama dalam tempoh yang lebih panjang.</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: "Pusingan antibiotik",
  },
  {
    kicker: '7.9', title: "Filogeni", sub: "membaca dan membina pokok evolusi",
    body: `
      <p class="lede"><b>Pokok filogenetik</b> atau <b>kladogram</b> ialah hipotesis tentang bagaimana kumpulan berkait melalui keturunan.</p>
      <p>Setiap <b>nod</b> ialah nenek moyang sepunya terkini bagi segala yang selepasnya. Dua kumpulan lebih rapat hubungannya jika nod sepunya mereka lebih baru. Memutarkan cabang pada sesuatu nod tidak mengubah apa-apa.</p>
      <p><b>Klad</b> ialah satu nenek moyang dan semua keturunannya. Klad ditakrifkan oleh <b>ciri terbitan sepunya</b>, iaitu sifat yang muncul pada nenek moyang sepunya mereka. Di sini setiap palang merah menandakan tempat sesuatu sifat muncul:</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p><b>Kumpulan luar</b>, iaitu lanselet, tidak berkongsi mana-mana sifat ini; ia menunjukkan keadaan yang bersifat nenek moyang. Pokok yang paling mudah, dengan perubahan paling sedikit, lebih diutamakan (<b>parsimoni</b>).</p>
      <p>Pokok dibina daripada morfologi dan, dengan lebih boleh dipercayai, daripada jujukan DNA dan protein. Kladogram hanya menunjukkan susunan percabangan; pokok filogenetik mungkin menskalakan panjang cabang mengikut masa atau jumlah perubahan. <b>Jam molekul</b> menggunakan kadar mutasi yang tetap untuk menganggar bila salasilah berpecah.</p>
      <p>Pokok bukan tangga: harimau bintang tidak lebih berevolusi daripada ikan tuna. Semua kumpulan hidup telah berevolusi selama tempoh yang sama panjang.</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: "Kladogram vertebrata",
  },
  {
    kicker: '7.10', title: "Pespesiesan", sub: "satu spesies menjadi dua",
    body: `
      <p class="lede">Menurut <b>konsep spesies biologi</b>, spesies ialah sekumpulan organisma yang ahlinya boleh mengawan dalam alam semula jadi dan menghasilkan anak yang boleh hidup dan subur, tetapi tidak boleh berbuat demikian dengan kumpulan lain.</p>
      <p>Spesies baharu terbentuk apabila populasi menjadi <b>terasing secara pembiakan</b>. Halangan pengasingan:</p>
      <table class="data">
        <tr><th>prazigot</th><td>habitat, masa, tingkah laku pemikatan, kesesuaian mekanikal, gamet yang tidak bercantum</td></tr>
        <tr><th>pascazigot</th><td>hibrid yang tidak hidup; hibrid mandul (baghal, daripada kuda dan keldai); hibrid yang anaknya gagal</td></tr>
      </table>
      <p><b>Pespesiesan alopatrik</b>, dalam rajah: halangan geografi memisahkan satu populasi. Tanpa aliran gen, kedua-dua bahagian itu menjadi berbeza melalui mutasi, hanyutan dan pemilihan. Jika kedua-duanya tidak lagi mengawan apabila halangan hilang, kedua-duanya ialah dua spesies.</p>
      <p><b>Pespesiesan simpatrik</b> berlaku tanpa halangan. Pada tumbuhan, ralat dalam meiosis boleh menghasilkan anak <b>poliploid</b> yang tidak boleh membentuk hibrid subur dengan spesies induk, iaitu spesies baharu dalam satu generasi.</p>
      <p><b>Kadar.</b> Dalam <b>gradualisme</b>, spesies berubah perlahan-lahan dan stabil; dalam <b>keseimbangan bertitik</b>, tempoh statis yang panjang dipecahkan oleh perubahan pantas. <b>Radiasi adaptif</b> ialah kemunculan pantas banyak spesies daripada satu nenek moyang apabila habitat atau sumber baharu terbuka, seperti burung finch Galápagos.</p>
    `,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: "Satu halangan membahagikan populasi",
  },
  {
    kicker: '7.11', title: "Variasi dan kecergasan dalam populasi", sub: "kepelbagaian ialah insurans sesebuah populasi",
    body: `
      <p class="lede">Variasi genetik sesuatu populasi menentukan sejauh mana populasi itu dapat bertahan apabila persekitaran berubah. Pemilihan hanya boleh memihak kepada alel yang sudah ada.</p>
      <p>Dalam rajah, satu hawar merentasi dua ladang. Dalam ladang klon, setiap tumbuhan mempunyai genotip yang sama, dan tiada yang bertahan. Dalam ladang yang berbeza-beza, ${M.RESIST_N} daripada ${M.PLOT_N} tumbuhan membawa kerintangan dan kekal untuk menanam semula ladang itu.</p>
      <p>Hal ini berlaku di Ireland pada tahun 1840-an. Ubi kentang yang ditanam dibiakkan sebagai klon, dan hawar kentang membunuh hampir semuanya, lalu menyebabkan kebuluran.</p>
      <p><b>Kecergasan</b> ialah kejayaan pembiakan: bilangan anak yang ditinggalkan oleh seseorang individu yang bertahan untuk membiak, berbanding yang lain. Ia bukan kekuatan atau jangka hayat. <b>Kecergasan relatif</b> membahagikan kejayaan setiap genotip dengan yang terbaik:</p>
      <table class="data">
        <tr><th>genotip</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>anak</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>kecergasan relatif</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>Kecergasan bergantung pada persekitaran. Di tempat malaria biasa berlaku, orang yang heterozigot bagi alel sel sabit menentang malaria dan mempunyai kecergasan tertinggi; di tempat malaria tiada, alel yang sama hanya membawa kos. <b>Kelebihan heterozigot</b> seperti ini mengekalkan kedua-dua alel dalam populasi.</p>
    `,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: "Hawar dalam ladang klon dan ladang yang berbeza-beza",
  },
  {
    kicker: '7.12', title: "Asal usul hidupan di Bumi", sub: "daripada molekul ringkas kepada sel",
    body: `
      <p class="lede">Bumi terbentuk kira-kira ${M.ORIGIN.earth} bilion tahun lalu. Permukaannya terlalu keras untuk hidupan sehingga kira-kira ${M.ORIGIN.hostile} bilion tahun lalu, dan bukti fosil awal tentang hidupan berusia kira-kira ${M.ORIGIN.fossil} bilion tahun.</p>
      <p><b>Molekul organik tanpa hidupan.</b> Pada ${M.ORIGIN.year}, Stanley Miller dan Harold Urey mendidihkan air ke dalam kelalang yang mengandungi metana (CH<sub>4</sub>), ammonia (NH<sub>3</sub>) dan hidrogen (H<sub>2</sub>), mengalirkan percikan api melaluinya sebagai kilat, dan menyejukkan hasilnya. Dalam masa seminggu, asid amino telah terbentuk. Eksperimen seperti ini menunjukkan bahawa monomer organik boleh terhasil daripada molekul tak organik, apabila diberi tenaga.</p>
      <p>Molekul organik mungkin juga terbentuk berhampiran lubang hidroterma di dasar laut dalam, atau tiba dengan meteorit.</p>
      <p>Model langkah-langkahnya:</p>
      <table class="data">
        <tr><th>1</th><td>sintesis abiotik monomer: asid amino, nukleotida</td></tr>
        <tr><th>2</th><td>monomer bercantum menjadi polimer, contohnya pada batu panas atau tanah liat</td></tr>
        <tr><th>3</th><td>polimer dibungkus dalam membran: <b>protosel</b> dengan kimia dalaman</td></tr>
        <tr><th>4</th><td>molekul yang mereplikasi diri memungkinkan pewarisan</td></tr>
      </table>
      <p><b>Dunia RNA.</b> RNA boleh menyimpan maklumat dan juga memangkinkan tindak balas (ribozim), jadi mungkin RNA ialah bahan genetik pertama, sebelum DNA dan protein mengambil alih peranan itu.</p>
    `,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: "Eksperimen Miller–Urey",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [["anjakan min", `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `${f2(1 - (1 - M.SEL.narrow) * u)} × permulaan`]] : [["memuncak pada", `±${f2(M.SEL.split * u)} SD`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: "Kulit pokok digelapkan oleh jelaga. Pada kulit pokok itu, rama-rama cerah menonjol kepada burung manakala yang gelap tidak: persekitaran menentukan warna yang dipilih.", facts: () => [["dimakan setiap generasi", `${pc(Mo.s)} rama-rama cerah, tiada yang gelap`]] },
  moths: { text: "Populasi. Warna boleh diwarisi; anak mengambil warna induknya. Rama-rama yang bertukar merah ialah yang cerah yang dijumpai burung; ruang kosong diisi oleh anak daripada yang terselamat.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: "Pecahan rama-rama gelap pada setiap generasi. Kelabu: apa yang dijangka oleh model. Merah: apa yang dilakukan oleh rama-rama ini. Peningkatan paling pantas apabila kedua-dua bentuk adalah biasa.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ["gelap, di sini", f2(M.MOTHS[g].n / Mo.n)], ["gelap, dijangka", f2(M.MOTH_F[g])]]; } },
  fitness: { text: "Kecergasan relatif bagi setiap nilai sifat: sejauh mana individu yang memilikinya bertahan dan membiak dalam persekitaran ini. Pemilihan membentuk semula populasi ke arah bahagian yang tinggi.", facts: () => [['scale', "bahagian atas papan = kecergasan tertinggi"]] },
  before: { text: "Taburan sifat pada permulaan: kebanyakan individu berhampiran tengah, beberapa di kedua-dua hujung.", facts: () => [['shape', "lengkung loceng"]] },
  directional: { text: "Pemilihan terarah: satu hujung dipilih, jadi seluruh taburan bergerak ke arah itu.", facts: selFacts('directional') },
  stabilizing: { text: "Pemilihan penstabil: nilai pertengahan dipilih dan kedua-dua hujung rugi, jadi variasi mengecil di sekitar min yang tidak berubah.", facts: selFacts('stabilizing') },
  disruptive: { text: "Pemilihan pemecah: kedua-dua hujung dipilih berbanding bahagian tengah, jadi populasi berpecah kepada dua bentuk.", facts: selFacts('disruptive') },
  crop: { text: "Ketinggian tumbuhan tanaman dalam generasi semasa. Garis kelabu ialah tempat tanaman bermula.", facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["serakan (SD)", `${A.sd} cm`]]; } },
  chosen: { text: `${pc(A.keep)} yang tertinggi, dikekalkan sebagai induk. Hanya mereka yang membiak; yang lain dibuang.`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ["min induk", `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ["min anak", `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: "Ketinggian purata tanaman. Pada setiap generasi, ia meningkat sebanyak separuh kelebihan induk, iaitu separuh yang boleh diwarisi.", facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["pertambahan setiap generasi", `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `Enam populasi yang terdiri daripada ${M.DRIFT.small} individu (${2 * M.DRIFT.small} salinan gen). Kebetulan semata-mata menolak p naik dan turun sehingga alel itu tetap (p = 1) atau hilang (p = 0).`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["tetap atau hilang", `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ["pertama pada generasi", `${Math.min(...smallFix)}`]]; } },
  large: { text: `Enam populasi yang terdiri daripada ${M.DRIFT.large}. Kebetulan yang sama, dipuratakan merentasi lebih ramai individu, hanya menggerakkan p sedikit.`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["julat p", `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: "Kolam gen: frekuensi alel dalam gamet. Merah ialah A (p), biru ialah a (q); p + q = 1. Di bahagian atas, sperma; di sisi, ovum.", facts: hwFacts },
  AA: { text: "Homozigot dominan: sperma A bertemu ovum A, p × p.", facts: hwFacts },
  Aa: { text: "Heterozigot: sperma A dengan ovum a, atau sperma a dengan ovum A. Dua segi empat tepat, pq setiap satu: 2pq.", facts: hwFacts },
  aa: { text: "Homozigot resesif: q × q. Satu-satunya genotip yang boleh dikira dengan mata kasar apabila a resesif, maka soalan bermula di sini.", facts: hwFacts },
  humerus: { text: "Humerus: satu tulang pada anggota atas setiap mamalia ini, walau apa pun fungsi anggota itu.", facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: "Radius dan ulna: dua tulang lengan bawah, panjang pada sayap kelawar, pendek dan lebar pada sirip ikan paus.", facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: "Karpal, tulang pergelangan tangan, di tempat yang sama pada setiap anggota.", facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: "Metakarpal dan falanks: lima digit. Panjang dan terbentang pada kelawar, tempat ia menyokong sayap; pendek pada kaki kucing.", facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: "Membran plasma, dwilapisan fosfolipid, membatasi setiap sel. Sel tumbuhan dan bakteria juga mempunyai dinding sel, yang diperbuat daripada bahan yang berbeza.", facts: () => [['in', "ketiga-tiganya"]] },
  dna: { text: "DNA ialah bahan genetik ketiga-tiganya. Kromosom tunggal bakteria berbentuk bulat dan terletak dalam sitoplasma; kromosom linear eukariot berada dalam nukleus.", facts: () => [['DNA', "ketiga-tiganya"], ['nucleus', "eukariot sahaja"]] },
  organelles: { text: "Mitokondria, organel berbalut membran. Terdapat pada eukariot, tidak pernah pada bakteria: bukti bahawa semua eukariot berkongsi satu nenek moyang.", facts: () => [['in', "sel tumbuhan dan haiwan"]] },
  ribo: { text: "Ribosom menterjemah mRNA menjadi protein dalam setiap sel hidup, dengan membaca kod genetik yang sama.", facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: "Nenek moyang ssepunya dan salasilah daripadanya. Eukariot berkongsi nenek moyang yang lebih baharu antara satu sama lain berbanding dengan bakteria.", facts: () => [["diwarisi oleh semua", "DNA, kod, ribosom, membran"]] },
  dish: { text: "Sebuah piring kultur agar. Pada setiap pusingan, antibiotik ditambah dan kemudian dibasuh, dan yang terselamat tumbuh semula.", facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: "Bakteria. Sel kelabu terdedah; merah membawa alel kerintangan yang timbul lebih awal melalui mutasi. Sel yang membahagi mewariskan jenisnya.", facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `Antibiotik membunuh ${pc(Dr.kill)} sel yang terdedah pada setiap pusingan dan tiada yang rintang. Ia memilih; ia tidak bermutasi.`, facts: () => [['kills', `${pc(Dr.kill)} yang terdedah`]] },
  stem: { text: "Salasilah yang menuju ke harimau bintang, dan nod tempat salasilah lain berpisah daripadanya. Setiap nod ialah nenek moyang sepunya.", facts: s => [["masa dicapai", `${f2(M.treeS(s.c) / M.TREE.top)} perjalanan`]] },
  outgroup: { text: "Lanselet: kordat tanpa tulang belakang. Sebagai kumpulan luar, ia tidak mempunyai sifat terbitan, jadi ia menunjukkan keadaan nenek moyang bagi setiap sifat.", facts: () => [["ciri terbitan", "0 daripada 5"]] },
  branches: { text: "Taksa di hujung ialah kumpulan yang masih hidup. Tuna dan harimau bintang sama-sama moden; pokok ini merekodkan berapa lama dahulu salasilah berpisah, bukan mana yang lebih tinggi.", facts: () => M.TAXA.slice(1).map((t, i) => [t, `${i + 1} daripada 5 sifat`]) },
  traits: { text: "Ciri terbitan yang dikongsi, masing-masing diperoleh sekali pada cabang di bawah klad yang memilikinya.", facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: "Bahagian barat. Tanpa aliran gen dari timur, mutasi, hanyutan dan pemilihannya sendiri menggerakkannya ke satu arah (merah).", facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: "Bahagian timur, berubah dengan caranya sendiri (biru).", facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: "Sebatang sungai yang tidak dapat direntasi oleh haiwan: tiada aliran gen. Apabila sungai itu hilang, kedua-dua kumpulan bertemu tetapi tidak lagi mengawan: dua spesies.", facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: "Ladang klon: setiap tumbuhan mempunyai genotip yang sama, jadi patogen yang membunuh satu akan membunuh semua.", facts: () => [['resistant', `0 daripada ${M.PLOT_N}`]] },
  diverse: { text: "Ladang yang berbeza-beza: genotip yang berlainan. Sebahagian (biru) membawa kerintangan, jadi populasi bertahan daripada hawar.", facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: "Barisan hadapan patogen. Ia hanya membunuh tumbuhan tanpa alel kerintangan.", facts: s => [["merentasi padang", pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: "Kelalang didih mewakili lautan awal. Pemanasannya menghantar wap air ke dalam kelalang gas.", facts: () => [['contents', 'water']] },
  atmosphere: { text: "Kelalang gas: metana, ammonia dan hidrogen bersama wap air, atmosfera penurunan. Percikan api antara elektrod membekalkan tenaga, seperti kilat.", facts: () => [['gases', "CH₄, NH₃, H₂, H₂O"], ['energy', "bunga api elektrik"]] },
  condenser: { text: "Kondenser menyejukkan gas supaya air dan molekul baharu jatuh semula sebagai cecair, seperti hujan.", facts: () => [['role', 'cooling']] },
  trap: { text: "Sampel diambil di sini. Sampel itu mengandungi asid amino dan sebatian organik lain yang tidak wujud pada permulaan.", facts: () => [['found', "asid amino"]] },
  molecules: { text: "Molekul beredar. Kelabu: gas permulaan dan air. Merah: molekul organik yang terhasil dalam percikan, dibawa turun ke dalam air.", facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};

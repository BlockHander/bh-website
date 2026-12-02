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
    kicker: "Bab 7", title: "Seleksi alam", sub: "bagaimana populasi berubah dari generasi ke generasi",
    body: `
      <p class="lede">Suatu populasi berevolusi ketika susunan genetiknya berubah dari satu generasi ke generasi berikutnya. Seleksi alam adalah perubahan yang muncul karena sebagian sifat yang dapat diwariskan menghasilkan lebih banyak keturunan daripada yang lain.</p>
      <p>Pada gambar, ngengat hinggap di kulit kayu yang menghitam karena jelaga. Burung mudah menemukan ngengat yang terang dan memakannya; ngengat yang gelap sulit terlihat. Yang bertahan hidup berkembang biak, dan keturunannya mirip dengannya. Dari generasi ke generasi, bentuk gelap menyebar: ${M.MOTHS[0].n} dari ${Mo.n} ngengat pada awalnya, ${M.MOTHS[Mo.gens].n} setelah ${Mo.gens} generasi.</p>
      <p>Tidak ada ngengat yang berubah warna. Seleksi bekerja pada individu, tetapi yang berevolusi adalah <b>populasi</b>.</p>
      <p>Bab ini membahas cara kerja seleksi dan apa yang diseleksinya, gaya lain yang mengubah frekuensi alel (hanyutan genetik, aliran gen, mutasi), model Hardy–Weinberg untuk populasi yang tidak berevolusi, bukti evolusi dan keturunan dari nenek moyang yang sama, cara membaca pohon kekerabatan, bagaimana spesies baru terbentuk, dan bagaimana kehidupan mungkin bermula.</p>
`,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: "Ngengat pada kulit kayu gelap",
  },
  {
    kicker: '7.1', title: "Pengantar seleksi alam", sub: "variasi, pewarisan, produksi berlebih, keberhasilan yang berbeda",
    body: `
      <p class="lede">Seleksi alam berasal dari empat pengamatan tentang populasi mana pun.</p>
      <table class="data">
        <tr><th>1</th><td>Individu <b>bervariasi</b> dalam sifatnya.</td></tr>
        <tr><th>2</th><td>Sebagian variasi itu <b>dapat diwariskan</b>: diturunkan dari induk ke keturunan melalui gen.</td></tr>
        <tr><th>3</th><td>Keturunan yang dihasilkan lebih banyak daripada yang dapat bertahan hidup, sehingga individu saling <b>bersaing</b> memperebutkan sumber daya yang terbatas.</td></tr>
        <tr><th>4</th><td>Individu yang sifat turunannya lebih cocok dengan lingkungan bertahan hidup dan bereproduksi lebih banyak.</td></tr>
      </table>
      <p>Jadi sifat turunan yang menguntungkan menjadi lebih umum pada generasi berikutnya. <b>Lingkungan</b> menentukan sifat mana yang menguntungkan, dan ketika lingkungan berubah, arah seleksi ikut berubah.</p>
      <p><b>Ngengat berbintik.</b> Di Inggris pada masa industri, jelaga menggelapkan batang pohon dan bentuk gelap menjadi umum. Ketika polusi udara dikurangi, batang pohon kembali terang dan bentuk terang kembali.</p>
      <p><b>Sebuah model.</b> Misalkan burung memakan ${pc(Mo.s)} ngengat terang setiap generasi dan tidak memakan yang gelap. Jika proporsi <i>f</i> adalah ngengat gelap, proporsi gelap di antara yang bertahan hidup adalah</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>generasi</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>gelap, harapan</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>gelap, pada gambar</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>Seleksi tidak acak, tetapi variasi yang disortirnya muncul melalui mutasi acak. Seekor ngengat tidak bisa menjadi gelap hanya karena warna gelap akan membantunya.</p>
`,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: "Bentuk gelap menyebar",
  },
  {
    kicker: '7.2', title: "Seleksi alam bekerja pada fenotipe", sub: "seleksi terarah, penstabil, dan disruptif",
    body: `
      <p class="lede">Seleksi bekerja pada <b>fenotipe</b>, yaitu sifat yang tampak pada organisme, dan melalui fenotipe itu pada gen yang menghasilkannya. Tekanannya datang dari lingkungan: pemangsa, iklim, makanan, penyakit, pesaing.</p>
      <p>Pada setiap panel, abu-abu adalah sebaran sifat sebelum seleksi, biru menunjukkan seberapa baik setiap nilai sifat bertahan hidup dan bereproduksi, dan merah adalah populasi setelah ${M.SEL.gens} generasi.</p>
      <table class="data">
        <tr><th>seleksi</th><th>menguntungkan</th><th>populasi</th></tr>
        <tr><td><b>terarah</b></td><td>salah satu ekstrem</td><td>rata-rata bergeser ke arahnya</td></tr>
        <tr><td><b>penstabil</b></td><td>bagian tengah</td><td>variasi menyempit</td></tr>
        <tr><td><b>disruptif</b></td><td>kedua ekstrem</td><td>terbelah menjadi dua bentuk</td></tr>
      </table>
      <p><b>Terarah.</b> Setelah kekeringan di Galápagos menyisakan terutama biji besar yang keras, burung kutilang tanah dengan paruh lebih tebal bertahan lebih baik, dan rata-rata ketebalan paruh generasi berikutnya lebih besar.</p>
      <p><b>Penstabil.</b> Bayi manusia dengan berat lahir sangat rendah atau sangat tinggi secara historis lebih jarang bertahan hidup daripada bayi dengan berat sedang.</p>
      <p><b>Disruptif.</b> Pada salah satu jenis kutilang Afrika, burung berparuh kecil memakan biji lunak dan burung berparuh besar memecahkan biji keras; paruh berukuran sedang tidak baik untuk keduanya.</p>
      <p><b>Seleksi seksual</b> menguntungkan sifat yang memenangkan pasangan, seperti ekor merak, bahkan ketika sifat itu mempersulit kelangsungan hidup.</p>
`,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: "Tiga cara mengubah populasi",
  },
  {
    kicker: '7.3', title: "Seleksi buatan", sub: "manusia memilih siapa yang berkembang biak",
    body: `
      <p class="lede">Pada <b>seleksi buatan</b>, manusia menentukan individu mana yang berkembang biak, dengan memilih sifat yang diinginkan. Mekanismenya sama dengan seleksi alam; yang menyeleksi adalah manusia.</p>
      <p>Seorang pemulia menyimpan ${pc(A.keep)} tanaman tertinggi dari suatu tanaman budidaya sebagai induk pada setiap generasi. Pada generasi 0, rata-rata tanamannya ${A.m0} cm; setiap tanaman yang dipilih setidaknya ${M.artCut(0).toFixed(1)} cm, dan rata-rata tanaman terpilih ${(A.m0 + M.ART_GAIN).toFixed(1)} cm. Keturunannya rata-rata ${M.ART_MEAN[1].toFixed(1)} cm: lebih tinggi, tetapi tidak setinggi induknya, karena sebagian variasi tinggi berasal dari tanah dan air, bukan dari gen.</p>
      <table class="data">
        <tr><th>generasi</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>tinggi rata-rata (cm)</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>Seleksi hanya menyortir variasi yang sudah ada dan dapat diwariskan.</p>
      <p><b>Satu spesies liar, banyak tanaman budidaya.</b> Sawi liar, <i>Brassica oleracea</i>, dimuliakan menjadi:</p>
      <table class="data">
        <tr><th>dipilih untuk</th><th>tanaman</th></tr>
        <tr><td>daun</td><td>kale</td></tr>
        <tr><td>kuncup ujung</td><td>kubis</td></tr>
        <tr><td>kuncup samping</td><td>kubis Brussel</td></tr>
        <tr><td>bunga dan batang</td><td>brokoli</td></tr>
        <tr><td>batang</td><td>kohlrabi</td></tr>
      </table>
      <p>Ras anjing, yang semuanya berasal dari serigala, adalah contoh lain. Perbedaan besar di antara mereka muncul dalam beberapa ribu tahun.</p>
`,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: "Mengawinkan seperlima individu tertinggi",
  },
  {
    kicker: '7.4', title: "Genetika populasi", sub: "hanyutan genetik, efek leher botol, efek pendiri, dan aliran gen",
    body: `
      <p class="lede">Evolusi adalah perubahan <b>frekuensi alel</b> dalam suatu populasi. Seleksi alam adalah salah satu penyebabnya; kebetulan acak, migrasi, dan mutasi adalah penyebab lainnya.</p>
      <p><b>Mutasi</b> adalah sumber alel baru; mutasi menjadi bahan baku bagi semua penyebab lainnya.</p>
      <p><b>Hanyutan genetik</b> adalah perubahan acak frekuensi alel dari satu generasi ke generasi berikutnya, karena individu mana yang kebetulan bereproduksi sebagian ditentukan oleh peluang. Pengaruhnya paling kuat pada populasi kecil. Pada gambar, setiap populasi dimulai dari <i>p</i> = ${M.DRIFT.p0}:</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>alel hilang atau menetap pada generasi ke-${M.DRIFT.gens}</td><td>${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)} dari ${M.DRIFT.lines}</td><td>${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)} dari ${M.DRIFT.lines}</td></tr>
        <tr><td><i>p</i> pada generasi ke-${M.DRIFT.gens}</td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))} sampai ${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>Hanyutan genetik mengabaikan kebugaran: alel yang merugikan bisa menetap dan alel yang berguna bisa hilang. Hanyutan genetik mengurangi variasi genetik dalam populasi.</p>
      <p>Dua kasus hanyutan genetik. <b>Efek leher botol</b>: bencana atau perburuan berlebihan menyisakan populasi hanya beberapa individu, yang alelnya mungkin tidak mewakili populasi asal. <b>Efek pendiri</b>: beberapa individu menempati tempat baru, dan populasi baru hanya membawa alel mereka.</p>
      <p><b>Aliran gen</b> adalah perpindahan alel antarpopulasi melalui individu atau gamet yang bermigrasi. Aliran gen membuat populasi menjadi lebih mirip.</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: "Hanyutan genetik pada populasi kecil dan besar",
  },
  {
    kicker: '7.5', title: "Kesetimbangan Hardy–Weinberg", sub: "populasi yang tidak berevolusi",
    body: `
      <p class="lede">Untuk gen dengan dua alel, misalkan <i>p</i> adalah frekuensi <i>A</i> dan <i>q</i> adalah frekuensi <i>a</i>. Maka</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>Jika gamet bergabung secara acak, keturunan <i>AA</i> memerlukan <i>A</i> dari kedua induk, peluangnya <i>p</i>²; <i>aa</i>, <i>q</i>²; <i>Aa</i>, <i>pq</i> dengan dua cara, 2<i>pq</i>. Itulah persegi pada gambar. Frekuensi alel tetap tidak berubah, generasi demi generasi, jika lima syarat terpenuhi:</p>
      <table class="data">
        <tr><td>populasi besar</td><td>tidak ada hanyutan</td></tr>
        <tr><td>tidak ada migrasi</td><td>tidak ada aliran gen</td></tr>
        <tr><td>tidak ada mutasi</td><td>tidak ada alel baru</td></tr>
        <tr><td>perkawinan acak</td><td>tidak ada pemilihan pasangan</td></tr>
        <tr><td>tidak ada seleksi alam</td><td>kebugaran sama</td></tr>
      </table>
      <p>Populasi nyata jarang memenuhi kelima syarat itu. Persamaan ini adalah model nol: populasi yang menyimpang darinya sedang berevolusi.</p>
      <p><b>Contoh.</b> Bunga putih bersifat resesif. Dalam populasi yang setimbang, ${M.HWX.white} dari ${M.HWX.n} tanaman berbunga putih:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>Jadi sekitar ${Math.round(hx.Aa * M.HWX.n)} dari ${M.HWX.n} tanaman berbunga ungu tetapi membawa alel putih, dan ${Math.round(hx.AA * M.HWX.n)} adalah <i>AA</i>. Selalu mulai dari <i>q</i>²: fenotipe resesif adalah satu-satunya genotipe yang terlihat langsung.</p>
      <p><b>Uji.</b> Hasil penghitungan menemukan ${M.HWC.AA} <i>AA</i>, ${M.HWC.Aa} <i>Aa</i>, ${M.HWC.aa} <i>aa</i>. Maka <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)}, dan kesetimbangan memprediksi ${Math.round(hc.AA * M.HWC_N)}, ${Math.round(hc.Aa * M.HWC_N)}, ${Math.round(hc.aa * M.HWC_N)}. Heterozigot terlalu sedikit: ada sesuatu, seperti perkawinan tidak acak, yang bekerja. Uji khi-kuadrat menunjukkan apakah selisihnya lebih besar daripada yang terjadi karena kebetulan.</p>`,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: "p² + 2pq + q² = 1",
  },
  {
    kicker: '7.6', title: "Bukti evolusi", sub: "fosil, anatomi, molekul, dan geografi",
    body: `
      <p class="lede">Evolusi didukung oleh beberapa jenis bukti independen yang saling sejalan.</p>
      <p><b>Struktur homolog</b> memiliki asal yang sama tetapi fungsinya bisa berbeda. Pada gambar, tungkai depan manusia, kucing, paus, dan kelelawar tersusun dari tulang-tulang yang sama dengan urutan yang sama: satu tulang lengan atas, dua tulang lengan bawah, tulang pergelangan, lima jari. Kemiripannya karena diwariskan dari nenek moyang yang sama, bukan karena tugasnya mirip.</p>
      <p><b>Struktur analog</b> menjalankan tugas yang mirip tetapi berevolusi secara terpisah: sayap burung dan sayap serangga. Itu adalah <b>evolusi konvergen</b>, dan bukan bukti kekerabatan dekat.</p>
      <p><b>Struktur vestigial</b> adalah sisa struktur yang mengecil, yang dahulu berfungsi pada nenek moyang, seperti tulang pinggul kecil pada paus.</p>
      <p><b>Fosil.</b> Lapisan batuan yang lebih dalam umumnya lebih tua, dan fosilnya menunjukkan perubahan seiring waktu. <b>Penanggalan radiometrik</b> memberikan umur absolut. Kalium-40 memiliki waktu paruh ${M.K40.half} miliar tahun; batuan yang tersisa ${pc(M.K40.left)} kalium-40-nya telah melewati ${Math.log2(1 / M.K40.left)} waktu paruh, sehingga umurnya sekitar ${M.K40_AGE} miliar tahun.</p>
      <p><b>Bukti molekuler.</b> Semakin mirip urutan DNA dan protein dua spesies, semakin baru keduanya berbagi nenek moyang. Sitokrom c manusia dan simpanse, protein dalam rantai transpor elektron, identik dalam urutan asam amino.</p>
      <p><b>Biogeografi.</b> Spesies pulau paling mirip dengan spesies daratan terdekat, seperti di Galápagos.</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: "Satu set tulang, empat fungsi",
  },
  {
    kicker: '7.7', title: "Nenek moyang bersama", sub: "apa yang dimiliki bersama oleh semua sel hidup",
    body: `
      <p class="lede">Ciri yang dimiliki semua makhluk hidup paling baik dijelaskan oleh keturunan dari nenek moyang yang sama.</p>
      <p><b>Ketiga domain</b> (Bacteria, Archaea, Eukarya) memiliki:</p>
      <table class="data">
        <tr><td>DNA dan RNA</td><td>membawa informasi genetik</td></tr>
        <tr><td>kode genetik</td><td>kodon yang sama menentukan asam amino yang sama, dengan sedikit pengecualian</td></tr>
        <tr><td>ribosom</td><td>menerjemahkan mRNA menjadi protein</td></tr>
        <tr><td>jalur metabolisme inti</td><td>misalnya glikolisis</td></tr>
        <tr><td>membran plasma</td><td>lapisan ganda fosfolipid</td></tr>
      </table>
      <p>Itulah sebabnya gen manusia yang dimasukkan ke dalam bakteri dapat diterjemahkan menjadi protein manusia.</p>
      <p><b>Semua eukariota</b> juga memiliki ciri yang tidak dimiliki bakteri, bukti bahwa mereka berasal dari satu nenek moyang eukariota:</p>
      <table class="data">
        <tr><td>organel berselaput membran</td><td>nukleus, mitokondria</td></tr>
        <tr><td>kromosom linear</td><td>bakteri memiliki satu kromosom sirkular</td></tr>
        <tr><td>gen yang mengandung intron</td><td>dibuang dari RNA sebelum translasi</td></tr>
      </table>
      <p>Pada gambar, denyut merah mengalir dari satu nenek moyang ke setiap sel: ribosom dan kode yang dibacanya diwariskan, bukan ditemukan tiga kali.</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: "Tiga sel, satu nenek moyang",
  },
  {
    kicker: '7.8', title: "Evolusi yang terus berlanjut", sub: "resistansi, berevolusi di depan mata kita",
    body: `
      <p class="lede">Semua spesies terus berevolusi. Hal ini dapat terlihat dalam beberapa tahun pada makhluk dengan generasi pendek dan seleksi yang kuat.</p>
      <p><b>Resistensi antibiotik.</b> Suatu biakan berisi ${M.BUGS[0].n} sel resisten di antara ${Dr.n}. Setiap perlakuan membunuh ${pc(Dr.kill)} sel yang rentan dan tidak ada sel yang resisten; sel yang bertahan membelah dan memenuhi kembali cawan.</p>
      <table class="data">
        <tr><th>putaran</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>resisten, perkiraan</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>resisten, pada gambar</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>Antibiotik tidak menyebabkan resistensi. Alel resistensi muncul lebih dulu melalui mutasi acak; obat memilihnya dengan membunuh semua yang lain.</p>
      <p>Hal yang sama terjadi pada serangga dan pestisida, gulma dan herbisida, sel tumor dan kemoterapi, serta HIV dan obat antivirus. Virus influenza berubah begitu cepat sehingga vaksinnya dibuat ulang setiap tahun. Patogen yang berevolusi untuk menginfeksi inang baru menyebabkan <b>penyakit baru muncul</b>.</p>
      <p>Catatan fosil dan genom merekam perubahan berkelanjutan yang sama dalam waktu yang lebih panjang.</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: "Putaran antibiotik",
  },
  {
    kicker: '7.9', title: "Filogeni", sub: "membaca dan membuat pohon evolusi",
    body: `
      <p class="lede"><b>Pohon filogenetik</b> atau <b>kladogram</b> adalah hipotesis tentang bagaimana kelompok-kelompok berkerabat melalui keturunan.</p>
      <p>Setiap <b>simpul</b> adalah nenek moyang bersama terdekat dari semua yang ada di luarnya. Dua kelompok semakin dekat kekerabatannya jika simpul bersama mereka semakin baru. Memutar cabang pada suatu simpul tidak mengubah apa pun.</p>
      <p><b>Klad</b> adalah satu nenek moyang beserta semua keturunannya. Klad ditentukan oleh <b>karakter turunan bersama</b>, yaitu sifat yang muncul pada nenek moyang bersama mereka. Di sini setiap batang merah menandai tempat sifat muncul:</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p><b>Kelompok luar</b>, yaitu lanselet, tidak memiliki satu pun sifat ini; ia menunjukkan keadaan leluhur. Pohon yang paling sederhana, dengan perubahan paling sedikit, lebih disukai (<b>parsimoni</b>).</p>
      <p>Pohon disusun dari morfologi dan, yang lebih andal, dari urutan DNA dan protein. Kladogram hanya menunjukkan urutan percabangan; pohon filogenetik dapat menskalakan panjang cabang menurut waktu atau jumlah perubahan. <b>Jam molekuler</b> memakai laju mutasi yang tetap untuk memperkirakan kapan garis keturunan memisah.</p>
      <p>Pohon bukanlah tangga: macan tutul tidak lebih berevolusi daripada ikan tuna. Semua kelompok makhluk hidup telah berevolusi selama waktu yang sama lamanya.</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: "Kladogram vertebrata",
  },
  {
    kicker: '7.10', title: "Spesiasi", sub: "satu spesies menjadi dua",
    body: `
      <p class="lede">Menurut <b>konsep spesies biologis</b>, spesies adalah kelompok yang anggotanya dapat saling kawin di alam dan menghasilkan keturunan yang hidup dan subur, tetapi tidak dapat melakukannya dengan kelompok lain.</p>
      <p>Spesies baru terbentuk ketika populasi mengalami <b>isolasi reproduksi</b>. Penghalang isolasinya:</p>
      <table class="data">
        <tr><th>prazigotik</th><td>habitat, waktu, perilaku kawin, kecocokan bentuk organ, gamet yang tidak menyatu</td></tr>
        <tr><th>pascazigotik</th><td>hibrida yang tidak bertahan hidup; hibrida mandul (bagal, dari kuda dan keledai); hibrida yang keturunannya gagal</td></tr>
      </table>
      <p><b>Spesiasi alopatrik</b>, pada gambar: penghalang geografis membagi suatu populasi. Tanpa aliran gen, kedua bagian berdivergensi melalui mutasi, hanyutan genetik, dan seleksi. Jika keduanya tidak lagi kawin saat penghalang hilang, keduanya menjadi dua spesies.</p>
      <p><b>Spesiasi simpatrik</b> terjadi tanpa penghalang. Pada tumbuhan, kesalahan pada meiosis dapat menghasilkan keturunan <b>poliploid</b> yang tidak dapat membentuk hibrida subur dengan spesies induknya, yaitu spesies baru dalam satu generasi.</p>
      <p><b>Laju.</b> Pada <b>gradualisme</b>, spesies berubah secara perlahan dan stabil; pada <b>kesetimbangan bertitik</b>, stasis yang panjang diselingi perubahan cepat. <b>Radiasi adaptif</b> adalah munculnya banyak spesies dengan cepat dari satu nenek moyang saat habitat atau sumber daya baru terbuka, seperti pada burung pinch Galápagos.</p>
    `,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: "Sebuah penghalang membagi populasi",
  },
  {
    kicker: '7.11', title: "Variasi dan kebugaran dalam populasi", sub: "keragaman adalah asuransi populasi",
    body: `
      <p class="lede">Variasi genetik suatu populasi menentukan seberapa baik populasi itu dapat bertahan terhadap perubahan lingkungan. Seleksi hanya dapat menguntungkan alel yang sudah ada.</p>
      <p>Pada gambar, hawar melintasi dua ladang. Di ladang klon, setiap tanaman memiliki genotipe yang sama, dan tidak ada yang bertahan. Di ladang yang bervariasi, ${M.RESIST_N} dari ${M.PLOT_N} tanaman membawa sifat tahan dan tersisa untuk menanaminya kembali.</p>
      <p>Hal ini terjadi di Irlandia pada tahun 1840-an. Kentang yang ditanam diperbanyak sebagai klon, dan hawar kentang membunuh hampir semuanya, sehingga menyebabkan kelaparan.</p>
      <p><b>Kebugaran</b> (fitness) adalah keberhasilan reproduksi: jumlah keturunan yang ditinggalkan suatu individu yang bertahan hidup sampai bereproduksi, relatif terhadap yang lain. Kebugaran bukan kekuatan atau umur panjang. <b>Kebugaran relatif</b> membagi keberhasilan tiap genotipe dengan yang terbaik:</p>
      <table class="data">
        <tr><th>genotipe</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>keturunan</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>kebugaran relatif</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>Kebugaran bergantung pada lingkungan. Di tempat malaria umum, orang yang heterozigot untuk alel sel sabit tahan terhadap malaria dan memiliki kebugaran tertinggi; di tempat tanpa malaria, alel yang sama hanya membawa kerugian. <b>Keunggulan heterozigot</b> seperti ini mempertahankan kedua alel dalam populasi.</p>
    `,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: "Hawar di ladang klon dan ladang yang bervariasi",
  },
  {
    kicker: '7.12', title: "Asal usul kehidupan di Bumi", sub: "dari molekul sederhana hingga sel",
    body: `
      <p class="lede">Bumi terbentuk sekitar ${M.ORIGIN.earth} miliar tahun lalu. Permukaannya terlalu keras bagi kehidupan sampai sekitar ${M.ORIGIN.hostile} miliar tahun lalu, dan bukti fosil tertua kehidupan berusia sekitar ${M.ORIGIN.fossil} miliar tahun.</p>
      <p><b>Molekul organik tanpa kehidupan.</b> Pada ${M.ORIGIN.year}, Stanley Miller dan Harold Urey mendidihkan air ke dalam labu berisi metana (CH<sub>4</sub>), amonia (NH<sub>3</sub>), dan hidrogen (H<sub>2</sub>), mengalirkan percikan listrik seperti petir, lalu mendinginkan hasilnya. Dalam seminggu, asam amino telah terbentuk. Percobaan seperti ini menunjukkan bahwa monomer organik dapat terbentuk dari molekul anorganik, jika ada energi.</p>
      <p>Molekul organik mungkin juga terbentuk di dekat ventilasi hidrotermal laut dalam, atau datang bersama meteorit.</p>
      <p>Model tahapannya:</p>
      <table class="data">
        <tr><th>1</th><td>sintesis abiotik monomer: asam amino, nukleotida</td></tr>
        <tr><th>2</th><td>monomer bergabung menjadi polimer, misalnya pada batuan panas atau tanah liat</td></tr>
        <tr><th>3</th><td>polimer terbungkus membran: <b>protosel</b> dengan kimia internal</td></tr>
        <tr><th>4</th><td>molekul yang dapat mereplikasi diri memungkinkan pewarisan</td></tr>
      </table>
      <p><b>Dunia RNA.</b> RNA dapat menyimpan informasi sekaligus mengkatalisis reaksi (ribozim), sehingga mungkin merupakan materi genetik pertama, sebelum DNA dan protein mengambil alih peran tersebut.</p>
    `,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: "Percobaan Miller–Urey",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [["pergeseran rata-rata", `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `${f2(1 - (1 - M.SEL.narrow) * u)} × awal`]] : [["puncak pada", `±${f2(M.SEL.split * u)} SD`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: "Kulit pohon menggelap karena jelaga. Di atasnya, ngengat terang tampak jelas bagi burung sedangkan ngengat gelap tidak: lingkungan menentukan warna mana yang diuntungkan.", facts: () => [["dimakan setiap generasi", `${pc(Mo.s)} ngengat terang, tanpa ngengat gelap`]] },
  moths: { text: "Populasinya. Warna bersifat menurun; keturunan mewarisi warna induknya. Ngengat yang memerah adalah ngengat terang yang ditemukan burung; celahnya terisi oleh keturunan dari yang selamat.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: "Proporsi ngengat gelap tiap generasi. Abu-abu: yang diharapkan model. Merah: yang terjadi pada ngengat ini. Kenaikannya paling cepat saat kedua bentuk sama-sama umum.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ["gelap, di sini", f2(M.MOTHS[g].n / Mo.n)], ["gelap, yang diharapkan", f2(M.MOTH_F[g])]]; } },
  fitness: { text: "Kebugaran relatif tiap nilai sifat: seberapa baik individu dengan nilai itu bertahan hidup dan berkembang biak di lingkungan ini. Seleksi membentuk ulang populasi ke arah bagian yang tinggi.", facts: () => [['scale', "bagian atas papan = kebugaran tertinggi"]] },
  before: { text: "Sebaran sifat di awal: sebagian besar individu dekat tengah, sedikit di kedua ekstrem.", facts: () => [['shape', "kurva lonceng"]] },
  directional: { text: "Seleksi direksional: satu ekstrem diuntungkan, sehingga seluruh sebaran bergeser ke arah itu.", facts: selFacts('directional') },
  stabilizing: { text: "Seleksi penstabil: nilai menengah diuntungkan dan kedua ekstrem dirugikan, sehingga variasi menyempit di sekitar rata-rata yang tidak berubah.", facts: selFacts('stabilizing') },
  disruptive: { text: "Seleksi disruptif: kedua ekstrem lebih diuntungkan daripada nilai tengah, sehingga populasi terbelah menjadi dua bentuk.", facts: selFacts('disruptive') },
  crop: { text: "Tinggi tanaman pada generasi saat ini. Garis abu-abu menunjukkan keadaan awal tanaman.", facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["sebaran (SD)", `${A.sd} cm`]]; } },
  chosen: { text: `${pc(A.keep)} tertinggi, dipertahankan sebagai induk. Hanya mereka yang berkembang biak; sisanya dibuang.`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ["rata-rata induk", `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ["rata-rata keturunan", `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: "Tinggi rata-rata tanaman. Setiap generasi naik sebesar setengah keunggulan induk, yaitu bagian yang diwariskan.", facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["pertambahan per generasi", `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `Enam populasi dengan ${M.DRIFT.small} individu (${2 * M.DRIFT.small} salinan gen). Kebetulan saja menaikkan dan menurunkan p sampai alel tetap (p = 1) atau hilang (p = 0).`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["tetap atau hilang", `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ["pertama pada generasi", `${Math.min(...smallFix)}`]]; } },
  large: { text: `Enam populasi dengan ${M.DRIFT.large}. Kebetulan yang sama, dirata-ratakan pada jauh lebih banyak individu, hanya menggeser p sedikit.`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["rentang p", `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: "Kolam gen: frekuensi alel di antara gamet. Merah adalah A (p), biru adalah a (q); p + q = 1. Di bagian atas, sperma; di sisi samping, sel telur.", facts: hwFacts },
  AA: { text: "Homozigot dominan: sperma A bertemu sel telur A, p × p.", facts: hwFacts },
  Aa: { text: "Heterozigot: sperma A dengan sel telur a, atau sperma a dengan sel telur A. Dua persegi panjang, masing-masing pq: 2pq.", facts: hwFacts },
  aa: { text: "Homozigot resesif: q × q. Satu-satunya genotipe yang dapat dihitung langsung dengan mata saat a resesif, jadi soal dimulai dari sini.", facts: hwFacts },
  humerus: { text: "Humerus: satu tulang pada anggota gerak depan setiap mamalia ini, apa pun fungsi anggota geraknya.", facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: "Radius dan ulna: dua tulang lengan bawah, panjang pada sayap kelelawar, pendek dan lebar pada sirip paus.", facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: "Karpal, tulang pergelangan tangan, berada di tempat yang sama pada setiap anggota gerak.", facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: "Metakarpal dan falang: lima jari. Panjang dan terentang pada kelelawar, tempat jari menopang sayap; pendek pada kaki kucing.", facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: "Membran plasma, lapisan ganda fosfolipid, membatasi setiap sel. Sel tumbuhan dan bakteri juga memiliki dinding sel, yang terbuat dari bahan berbeda.", facts: () => [['in', "ketiganya"]] },
  dna: { text: "DNA adalah materi genetik ketiganya. Kromosom tunggal bakteri berbentuk melingkar dan berada di sitoplasma; kromosom linear eukariota berada di dalam inti.", facts: () => [['DNA', "ketiganya"], ['nucleus', "hanya eukariota"]] },
  organelles: { text: "Mitokondria, organel berselubung membran. Ditemukan pada eukariota, tidak pernah pada bakteri: bukti bahwa semua eukariota memiliki satu nenek moyang.", facts: () => [['in', "sel tumbuhan dan hewan"]] },
  ribo: { text: "Ribosom menerjemahkan mRNA menjadi protein di setiap sel hidup, dengan membaca kode genetik yang sama.", facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: "Nenek moyang bersama dan garis keturunan darinya. Eukariota memiliki nenek moyang bersama yang lebih baru satu sama lain daripada dengan bakteri.", facts: () => [["diwariskan kepada semua", "DNA, kode, ribosom, membran"]] },
  dish: { text: "Cawan kultur berisi agar. Setiap putaran, antibiotik ditambahkan lalu dibilas, dan yang selamat tumbuh kembali.", facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: "Bakterinya. Sel abu-abu rentan; sel merah membawa alel resistensi yang muncul lebih dulu melalui mutasi. Sel yang membelah mewariskan tipenya.", facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `Antibiotik membunuh ${pc(Dr.kill)} sel rentan setiap putaran dan tidak membunuh sel yang resisten. Antibiotik menyeleksi; ia tidak memutasi.`, facts: () => [['kills', `${pc(Dr.kill)} dari yang rentan`]] },
  stem: { text: "Garis keturunan yang mengarah ke macan tutul, dan simpul tempat garis keturunan lain bercabang darinya. Setiap simpul adalah nenek moyang bersama.", facts: s => [["waktu tercapai", `${f2(M.treeS(s.c) / M.TREE.top)} dari jalur`]] },
  outgroup: { text: "Lanselet: kordata tanpa tulang belakang. Sebagai kelompok luar, ia tidak memiliki sifat turunan apa pun, sehingga menunjukkan keadaan leluhur tiap sifat.", facts: () => [["sifat turunan", "0 dari 5"]] },
  branches: { text: "Takson di ujung adalah kelompok yang masih hidup. Tuna dan macan tutul sama-sama modern; pohon ini mencatat berapa lama lalu garis keturunan berpisah, bukan mana yang lebih tinggi.", facts: () => M.TAXA.slice(1).map((t, i) => [t, `${i + 1} dari 5 sifat`]) },
  traits: { text: "Karakter turunan bersama, masing-masing diperoleh sekali pada cabang di bawah klad yang memilikinya.", facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: "Bagian barat. Tanpa aliran gen dari timur, mutasi, hanyutan genetik, dan seleksinya sendiri menggerakkannya ke satu arah (merah).", facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: "Bagian timur, berubah dengan caranya sendiri (biru).", facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: "Sungai yang tidak dapat diseberangi hewan: tidak ada aliran gen. Saat sungai hilang, kedua kelompok bertemu tetapi tidak lagi kawin: dua spesies.", facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: "Ladang klon: setiap tanaman memiliki genotipe yang sama, sehingga patogen yang membunuh satu tanaman akan membunuh semuanya.", facts: () => [['resistant', `0 dari ${M.PLOT_N}`]] },
  diverse: { text: "Ladang yang bervariasi: genotipenya berbeda. Sebagian (biru) membawa sifat tahan, sehingga populasi bertahan dari hawar.", facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: "Garis depan patogen. Ia hanya membunuh tanaman tanpa alel resistensi.", facts: s => [["di seluruh ladang", pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: "Labu didih mewakili lautan purba. Pemanasan mengalirkan uap air ke labu gas.", facts: () => [['contents', 'water']] },
  atmosphere: { text: "Labu gas: metana, amonia, dan hidrogen dengan uap air, atmosfer pereduksi. Percikan di antara elektrode menyediakan energi, seperti petir.", facts: () => [['gases', "CH₄, NH₃, H₂, H₂O"], ['energy', "percikan listrik"]] },
  condenser: { text: "Kondensor mendinginkan gas sehingga air dan molekul baru jatuh kembali sebagai cairan, seperti hujan.", facts: () => [['role', 'cooling']] },
  trap: { text: "Sampel diambil di sini. Sampel itu mengandung asam amino dan senyawa organik lain yang tidak ada pada awalnya.", facts: () => [['found', "asam amino"]] },
  molecules: { text: "Molekul bersirkulasi. Abu-abu: gas awal dan air. Merah: molekul organik yang terbentuk dalam percikan listrik, terbawa turun ke dalam air.", facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};

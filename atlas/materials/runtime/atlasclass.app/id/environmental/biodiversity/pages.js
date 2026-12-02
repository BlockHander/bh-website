// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const [A, B, C] = M.PLOTS.list, [NEAR, FAR] = M.ISLANDS, I = M.ISL, T = M.TOL, S = M.SEL, SEA = M.SEA, CK = M.CATSKILL;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.filter(n => n).forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };
const letters = ks => ks.map(j => 'ABCDE'[j]).join(', ');
const kept = [0, 1, 2, 3, 4].filter(j => M.shareAfter(j) > 0), lost = [0, 1, 2, 3, 4].filter(j => !M.shareAfter(j));

export const PAGES = [
  {
    kicker: "Bab 2", title: "Dunia makhluk hidup: keanekaragaman hayati", sub: "ragamnya, nilainya, dan bagaimana ia berubah",
    body: `
      <p class="lede">Keanekaragaman hayati adalah ragam kehidupan: gen dalam suatu populasi, spesies dalam suatu komunitas, dan habitat di suatu lanskap.</p>
      <p>Gambar ini adalah model bagaimana spesies terkumpul di pulau. Spesies baru tiba dari daratan utama (biru) dan yang lain punah (merah). Pada pulau besar yang dekat dengan daratan utama keduanya seimbang di ${NEAR.S} spesies; pada pulau kecil yang jauh, hanya ${FAR.S}.</p>
      <p>Bab ini dimulai dengan cara keanekaragaman hayati diukur dan mengapa ia membuat ekosistem tangguh, serta apa yang diberikan ekosistem kepada manusia secara cuma-cuma. Lalu ia bertanya apa yang membatasi tempat tiap spesies dapat hidup: pulau, toleransi terhadap kondisi, dan gangguan alam dari badai sampai zaman es. Bab ini diakhiri dengan bagaimana populasi beradaptasi melalui seleksi alam, dan bagaimana komunitas membangun kembali setelah gangguan, melalui suksesi.</p>`,
    cam: { target: [ST.island + 0.4, 1.4, 0], az: 0, el: 30, dist: 34 }, lit: 'nearIsl', look: {}, scene: 'island',
    fig: "Spesies di pulau",
  },
  {
    kicker: '2.1', title: "Pengantar keanekaragaman hayati", sub: "keanekaragaman genetik, spesies, dan habitat",
    body: `
      <p class="lede">Keanekaragaman hayati terdapat pada tiga tingkat: <b>keanekaragaman genetik</b> dalam suatu populasi, <b>keanekaragaman spesies</b> dalam suatu komunitas, dan <b>keanekaragaman habitat</b> dalam suatu ekosistem atau lanskap.</p>
      <p><b>Kekayaan spesies</b> adalah jumlah spesies yang berbeda. <b>Kemerataan spesies</b> adalah seberapa merata individu tersebar di antara spesies itu, kelimpahan relatifnya. Suatu komunitas bisa kaya tetapi tidak merata.</p>
      <p><b>Gambarnya.</b> Siswa menghitung tiga petak yang masing-masing berisi 20 tumbuhan, satu tumbuhan setiap kali. A dan B memiliki kekayaan yang sama, ${M.richness(A.counts)} spesies, tetapi spesies A merata (${A.counts.join(', ')}) dan B didominasi satu spesies (${B.counts.join(', ')}). C merata tetapi hanya memiliki ${M.richness(C.counts)}. Indeks keanekaragaman Simpson menggabungkan kekayaan dan kemerataan:</p>
      <div class="eq">${tex(String.raw`D = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(A.counts)} = ${F(M.simpson(A.counts))}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(B.counts)} = ${F(M.simpson(B.counts))}`)}</div>
      <p>C, merata tetapi dengan separuh spesies, mendapat skor ${F(M.simpson(C.counts))}. Di sini <i>n</i> adalah jumlah satu spesies dan <i>N</i> jumlah semua spesies. Indeks ini adalah peluang bahwa dua tumbuhan yang dipilih acak berbeda spesies.</p>
      <p><b>Mengapa penting.</b> Ekosistem dengan lebih banyak spesies lebih mungkin pulih dari gangguan: jika satu spesies hilang, yang lain dapat mengisi perannya. Ketika habitat hilang, spesies <b>spesialis</b>, yang membutuhkan kondisi sempit atau satu jenis makanan, lenyap lebih dulu, diikuti <b>generalis</b>. Spesies yang membutuhkan wilayah luas, seperti serigala dan kucing besar, juga menurun.</p>`,
    cam: { target: [ST.plots, 0.6, 0.2], az: 0, el: 34, dist: 38 }, lit: 'tally', look: {}, scene: 'plots',
    fig: "Menghitung tiga petak",
  },
  {
    kicker: '2.1', title: "Keanekaragaman genetik dan leher botol", sub: "mengapa populasi kecil rapuh",
    body: `
      <p class="lede">Makin beragam secara genetik suatu populasi, makin baik ia merespons tekanan lingkungan seperti penyakit baru, kekeringan, atau naiknya suhu: sebagian individu mungkin membawa alel yang membantu mereka bertahan hidup.</p>
      <p><b>Leher botol populasi</b> adalah penurunan tajam ukuran populasi, akibat bencana, penyakit, atau perburuan berlebihan. Penyintas yang sedikit hanya membawa sebagian alel populasi, dan alel yang tidak mereka miliki hilang meskipun populasi pulih.</p>
      <p><b>Gambarnya.</b> ${M.BOT_N} individu membawa ${M.ALLELES_BEFORE} alel satu gen, A sampai E (satu bentuk masing-masing), dalam jumlah ${M.BOT.counts.join(', ')}. Sebuah bencana membunuh semuanya kecuali ${M.SURV.length}, secara acak. Penyintas membawa alel ${letters(kept)}. Mereka berkembang biak kembali menjadi ${M.BOT_N}, tetapi setiap individu itu mewarisi ${letters(kept)}: alel ${letters(lost)} hilang, padahal ${letters(lost)} membentuk ${pct((M.BOT.counts[lost[0]] + M.BOT.counts[lost[1]]) / M.BOT_N)} dari populasi semula.</p>
      <p><b>Kasus nyata.</b> Anjing laut gajah utara diburu hingga mungkin tinggal ${M.SEALS.low} ekor pada ${M.SEALS.lowYear}. Setelah dilindungi, kini jumlahnya lebih dari ${k(Math.floor(M.SEALS.now / 1e5) * 1e5)}, tetapi variasi genetiknya sangat sedikit, sehingga satu penyakit baru saja dapat mengancam mereka semua.</p>
      <p>Populasi kecil juga kehilangan alel secara kebetulan dari satu generasi ke generasi berikutnya, dan perkawinan sekerabat membuat sifat resesif yang merugikan lebih umum. Konservasi berusaha menjaga populasi tetap besar dan saling terhubung.</p>`,
    cam: { target: [ST.bottle, 0.2, 0.3], az: 0, el: 40, dist: 30 }, lit: 'lost', look: {}, scene: 'bottle',
    fig: "Leher botol populasi",
  },
  {
    kicker: '2.2', title: "Jasa ekosistem", sub: "apa yang dilakukan ekosistem bagi manusia",
    body: `
      <p class="lede">Ekosistem memberi manfaat bagi manusia, yang disebut <b>jasa ekosistem</b>. Jasa ini terbagi menjadi empat kategori.</p>
      <table class="data">
        <tr><th>jasa</th><th>apa itu</th><th>contoh</th></tr>
        <tr><td>penyediaan</td><td>barang yang diambil langsung dari ekosistem</td><td>pangan, air tawar, kayu, serat, obat-obatan</td></tr>
        <tr><td>pengaturan</td><td>manfaat dari pengaturan proses alam</td><td>pengaturan iklim melalui penyimpanan karbon, pengendalian banjir, pemurnian air dan udara</td></tr>
        <tr><td>budaya</td><td>manfaat nonmaterial</td><td>rekreasi, pariwisata, nilai spiritual, kajian ilmiah</td></tr>
        <tr><td>pendukung</td><td>proses yang menjadi tumpuan semua jasa lain</td><td>siklus nutrisi, pembentukan tanah, produksi primer, habitat</td></tr>
      </table>
      <p>Penyerbukan tanaman oleh lebah juga merupakan jasa; sebagian daftar menggolongkannya sebagai pengaturan, yang lain sebagai pendukung.</p>
      <p><b>Gambarnya.</b> Hujan jatuh pada dua lereng. Pada lereng berhutan, daun, serasah, dan akar memperlambat air, dan sebagian besar meresap ke tanah (biru), mengisi ulang air tanah dan melepaskannya perlahan dan tersaring. Dalam model ini hanya ${pct(M.RAIN.runoff.forest)} yang menjadi limpasan. Pada lereng yang dibuka, ${pct(M.RAIN.runoff.cleared)} menjadi limpasan, cepat, membawa tanah (merah) ke sungai: banjir, air keruh, hilangnya tanah atas. Pengendalian banjir dan pemurnian air oleh hutan adalah jasa pengaturan.</p>
      <p><b>Jasa memiliki nilai ekonomi.</b> Kota New York memperoleh air minumnya dari Pegunungan Catskill. Pada 1990-an, alih-alih membangun instalasi penyaringan yang diperkirakan berbiaya $${CK.plant[0]}–${CK.plant[1]} miliar, kota itu mengeluarkan sekitar $${CK.protect} miliar untuk melindungi daerah tangkapan air, membiarkan hutan dan tanah membersihkan air.</p>
      <p>Aktivitas manusia, seperti penebangan habis, pengeringan lahan basah, dan penangkapan ikan berlebihan, mengganggu jasa ekosistem, dengan konsekuensi ekologis dan ekonomi.</p>`,
    cam: { target: [ST.services + 0.4, 1.4, 0], az: 24, el: 22, dist: 36 }, lit: 'infil', look: {}, scene: 'services',
    fig: "Hujan di dua lereng",
  },
  {
    kicker: '2.3', title: "Biogeografi pulau", sub: "ukuran, jarak, dan spesies yang dimiliki pulau",
    body: `
      <p class="lede"><b>Biogeografi pulau</b> mempelajari hubungan ekologis dan sebaran organisme di pulau, serta bagaimana komunitas mereka tersusun. Setiap spesies di pulau tiba dari tempat lain pada suatu waktu, atau berevolusi dari yang tiba.</p>
      <p><b>Model kesetimbangan.</b> Spesies mencapai pulau dari kumpulan daratan utama, di sini ${I.P} spesies. Makin sedikit yang sudah dimiliki pulau, makin banyak pendatang yang baru, sehingga <b>laju imigrasi</b> turun seiring terkumpulnya spesies. Makin banyak yang dimiliki, makin banyak yang bisa punah, sehingga <b>laju kepunahan</b> naik. Di mana kedua garis berpotongan, kedatangan menyeimbangkan kehilangan dan jumlah spesies tetap stabil, meskipun spesies mana yang ada terus berubah.</p>
      <ul>
        <li><b>Jarak:</b> pulau dekat menerima lebih banyak pendatang. Di sini imigrasi dimulai pada ${I.a.near} spesies baru per abad untuk yang dekat dan ${I.a.far} untuk yang jauh.</li>
        <li><b>Ukuran:</b> pulau besar memiliki lebih banyak habitat dan populasi lebih besar, yang lebih kecil kemungkinannya punah. Di sini laju kepunahan tiap spesies adalah ${I.b.large} per abad pada pulau besar dan ${I.b.small} pada pulau kecil.</li>
      </ul>
      <p>Pulau besar yang dekat menetap di ${NEAR.S} spesies; pulau kecil yang jauh di ${FAR.S}. Pasangan lainnya masing-masing menghasilkan ${M.eqS(I.a.near, I.b.small)}.</p>
      <p><b>Spesies dan luas.</b> Pada kebanyakan kasus, makin besar pulau, makin banyak spesiesnya. Luas sepuluh kali lipat biasanya menampung sekitar ${Math.round(M.areaFactor(10))} kali spesies.</p>
      <p><b>Evolusi di pulau.</b> Dengan sedikit pesaing serta makanan dan wilayah yang terbatas, spesies pulau sering berevolusi menjadi <b>spesialis</b>, dan satu pendatang dapat menyebar menjadi banyak spesies (<b>radiasi adaptif</b>), seperti burung pipit Darwin di Galápagos. Para spesialis ini rentan ketika <b>spesies invasif</b>, umumnya generalis, diperkenalkan dan mengalahkan mereka.</p>
      <p>Model ini juga berlaku untuk <b>pulau habitat</b>: serpihan hutan yang dikelilingi lahan pertanian, danau, puncak gunung, taman nasional.</p>`,
    cam: { target: [ST.island + 0.4, 1.8, -0.6], az: 0, el: 22, dist: 36 }, lit: 'immig', look: {}, scene: 'island',
    fig: "Model kesetimbangan",
  },
  {
    kicker: '2.4', title: "Toleransi ekologis", sub: "rentang kondisi yang dapat ditanggung suatu spesies",
    body: `
      <p class="lede"><b>Toleransi ekologis</b> adalah rentang kondisi, seperti suhu, salinitas, laju aliran, dan sinar matahari, yang dapat ditanggung organisme sebelum terjadi cedera atau kematian.</p>
      <p>Toleransi berlaku untuk individu maupun spesies. Dalam <b>rentang optimum</b>, organisme tumbuh dan berkembang biak paling baik, dan populasinya paling besar. Pada <b>zona tekanan fisiologis</b> di kedua sisi, mereka bertahan hidup tetapi tumbuh dan berkembang biak lebih sedikit, dan jumlahnya lebih sedikit. Di luar batas, pada <b>zona intoleransi</b>, mereka mati.</p>
      <p><b>Gambarnya.</b> Ikan sungai hipotetis. Rentang optimumnya ${T.s1}–${T.s2} °C; ia tertekan dari ${T.lo} sampai ${T.s1} °C dan dari ${T.s2} sampai ${T.hi} °C, dan tidak dapat bertahan di bawah ${T.lo} °C atau di atas ${T.hi} °C. Ikan di sungai di bawah grafik berkerumun di tempat air paling cocok bagi mereka.</p>
      <p>Organisme di luar rentang optimumnya dapat merespons dengan berpindah, mengubah perilaku, atau, selama beberapa generasi, beradaptasi. Batas toleransi suatu spesies menjelaskan banyak hal tentang tempat ia hidup: karang, misalnya, hidup hanya di tempat airnya cukup hangat, jernih, dan asin, dan mereka <b>memutih</b>, mengeluarkan alga yang memberi mereka makan, ketika air tetap lebih hangat sekitar 1 °C dari biasanya.</p>
      <p>Faktor yang paling sedikit tersedia relatif terhadap kebutuhan organisme sering menetapkan batasnya (<b>faktor pembatas</b>): fosfor di banyak danau, air di gurun.</p>`,
    cam: { target: [ST.tol, 0.4, 0], az: 0, el: 12, dist: 31 }, lit: 'probe', look: {}, scene: 'tol',
    fig: "Kurva toleransi",
  },
  {
    kicker: '2.5', title: "Gangguan alam pada ekosistem", sub: "periodik, episodik, dan acak, dari hari hingga zaman",
    body: `
      <p class="lede">Gangguan alam dapat mengubah ekosistem sebanyak, atau lebih dari, banyak gangguan buatan manusia. Letusan Gunung St. Helens pada 1980 meratakan sekitar 600 km² hutan dalam hitungan menit.</p>
      <p>Proses sistem Bumi beroperasi pada banyak skala waktu, dan dapat bersifat:</p>
      <ul>
        <li><b>periodik</b>, berulang pada selang teratur: pasang surut, musim, siklus zaman es;</li>
        <li><b>episodik</b>, berulang tidak teratur: kekeringan, El Niño setiap beberapa tahun, banjir;</li>
        <li><b>acak</b>, tanpa pola: letusan gunung berapi, gempa bumi, tumbukan meteorit.</li>
      </ul>
      <p><b>Iklim sepanjang waktu geologi.</b> Iklim Bumi telah berubah karena banyak sebab: variasi orbitnya, aktivitas gunung berapi, pergerakan benua. Selama beberapa ratus ribu tahun terakhir, zaman es datang dan pergi kira-kira setiap ${k(SEA.cycle)} tahun.</p>
      <p><b>Gambarnya.</b> Seiring lapisan es tumbuh di daratan, air yang dikandungnya keluar dari samudra, dan permukaan laut turun. Pada puncak zaman es terakhir, sekitar ${k(SEA.lgm)} tahun lalu, permukaan laut sekitar ${-SEA.low} m lebih rendah daripada sekarang. Dasar Selat Bering antara Asia dan Alaska hanya sekitar ${-SEA.sill} m di bawah, sehingga menjadi daratan kering, jembatan selebar sekitar 1,000 km. Hewan dan manusia menyeberanginya ke Amerika Utara; saat es mencair, laut naik dan membanjirinya kembali.</p>
      <p>Pergolakan lingkungan besar mengubah habitat di area luas, dan satwa liar merespons dengan bermigrasi, untuk jangka pendek (migrasi musiman) dan jangka panjang (sebaran bergeser saat iklim berubah).</p>`,
    cam: { target: [ST.sea - 2.2, -0.8, 0], az: 0, el: 20, dist: 42 }, lit: 'animals', look: {}, scene: 'sea',
    fig: "Jembatan darat Bering",
  },
  {
    kicker: '2.6', title: "Adaptasi", sub: "bagaimana populasi merespons lingkungan yang berubah",
    body: `
      <p class="lede">Seleksi alam bekerja pada sifat terwariskan, menyebabkan populasi beradaptasi dengan lingkungannya selama beberapa generasi melalui perubahan bertahap di tingkat genetik.</p>
      <p>Individu tidak beradaptasi; populasi yang beradaptasi. Individu bervariasi, sebagian karena membawa alel yang berbeda. Mereka yang sifatnya cocok dengan lingkungan saat ini bertahan dan bereproduksi lebih banyak, dan mewariskan alel itu, sehingga generasi berikutnya memiliki lebih banyak alel tersebut.</p>
      <p><b>Gambarnya.</b> Burung pipit hipotetis, mengikuti studi Peter dan Rosemary Grant di Daphne Major di Galápagos, tempat kekeringan pada 1977 menyisakan sebagian besar biji besar dan keras dan penyintas berparuh lebih dalam. Di sini ${S.N} burung memiliki kedalaman paruh rata-rata ${F(S.mu0, 1)} mm. Setiap generasi, ${pct(1 - M.SURVIVE)} terdangkal tidak mampu memecah biji dan kelaparan (merah). Penyintas rata-rata ${F(M.S_DIFF)} mm lebih dalam. Karena sifat ini hanya sebagian terwariskan, keturunan mereka (biru) rata-rata ${F(M.RESP)} mm lebih dalam daripada generasi orang tuanya:</p>
      <table class="data">
        <tr><th>generasi</th>${[0, 1, 2, 3, 4].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>rata-rata kedalaman paruh (mm)</th>${[0, 1, 2, 3, 4].map(g => `<td>${F(M.meanAt(g))}</td>`).join('')}</tr>
      </table>
      <p>Perubahan lingkungan, mendadak atau bertahap, dapat mengancam kelangsungan hidup suatu spesies. Individu harus mengubah perilaku, berpindah, atau mati. Suatu populasi beradaptasi hanya jika variasi terwariskan ada dan perubahannya cukup lambat relatif terhadap waktu generasinya. Itulah sebabnya bakteri dan serangga, dengan generasi pendek dan populasi sangat besar, cepat berevolusi menjadi resisten terhadap antibiotik dan pestisida, sedangkan spesies besar yang lambat berkembang biak sering tidak dapat mengikuti perubahan cepat.</p>`,
    cam: { target: [ST.select + 0.6, -0.4, 0], az: 0, el: 6, dist: 29 }, lit: 'starve', look: {}, scene: 'select',
    fig: "Seleksi pada kedalaman paruh",
  },
  {
    kicker: '2.7', title: "Suksesi ekologis", sub: "suksesi primer, dari batuan gundul",
    body: `
      <p class="lede"><b>Suksesi ekologis</b> adalah perubahan, dari waktu ke waktu, spesies yang menyusun suatu komunitas. Ada dua jenis utama: primer dan sekunder.</p>
      <p><b>Suksesi primer</b> terjadi di tempat yang tidak memiliki tanah dan tidak ada komunitas sebelumnya: batuan yang terbuka akibat gletser yang mundur, aliran lava yang mendingin, pulau vulkanik baru. Ia berlangsung berabad-abad atau lebih.</p>
      <p><b>Gambarnya.</b> <b>Spesies perintis</b>, lumut kerak dan lumut daun (merah), menjajah batuan gundul lebih dulu. Mereka tahan kondisi keras, kering, dan miskin nutrisi, dan mulai membentuk tanah: asam dari lumut kerak melapukkan batuan, dan sisa-sisa matinya menambah bahan organik. Seiring tanah mendalam, rumput dan herba masuk, lalu semak, lalu pohon penyuka matahari, dan akhirnya pohon tahan naungan, yang bibitnya dapat tumbuh di bawah naungan pohon di atasnya. Setiap tahap mengubah kondisi sedemikian rupa sehingga tahap berikutnya dapat mengambil alih.</p>
      <p>Selama suksesi, <b>biomassa total</b> naik seiring tumbuhan makin besar. <b>Kekayaan spesies</b> (biru) cenderung mencapai puncak pada tahap tengah, tempat spesies dari beberapa tahap tumpang tindih. <b>Produktivitas primer bersih</b> tinggi pada komunitas muda yang cepat tumbuh dan lebih rendah pada komunitas dewasa, tempat respirasi memakai banyak dari yang dibuat fotosintesis.</p>
      <p>Anggota perintis spesies suksesi awal sering pindah ke habitat kosong dan, seiring waktu, beradaptasi dengan kondisi khususnya, yang dapat menghasilkan spesies baru, seperti di pulau yang baru terbentuk.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 0, el: 16, dist: 38 }, lit: 'pioneers', look: { sec: 0 }, scene: 'succ',
    fig: "Suksesi primer",
  },
  {
    kicker: '2.7', title: "Suksesi sekunder, spesies kunci, dan spesies indikator", sub: "tumbuh kembali di tempat tanah masih ada",
    body: `
      <p class="lede"><b>Suksesi sekunder</b> terjadi di tempat gangguan menghilangkan komunitas tetapi meninggalkan tanah: setelah kebakaran, banjir, badai, penebangan, atau ladang pertanian yang ditinggalkan.</p>
      <p><b>Gambarnya.</b> Kebakaran (tunggul merah) membunuh tumbuhan, tetapi tanah (krem) tetap ada, dengan biji, akar, dan nutrisinya. Tidak ada tahap lumut kerak: rumput dan herba yang cepat tumbuh kembali dalam setahun, lalu semak, lalu pohon. Suksesi sekunder jauh lebih cepat daripada primer, puluhan tahun hingga sekitar ${M.SUCC.secondaryYears} tahun menuju hutan dewasa, bukan berabad-abad atau lebih.</p>
      <p>Gangguan mengatur ulang suksesi, dan lanskap petak-petak pada tahap berbeda memiliki lebih banyak habitat, dan lebih banyak spesies, daripada satu hutan dewasa yang seragam.</p>
      <p><b>Spesies kunci</b> adalah spesies yang aktivitasnya berperan besar dalam menentukan struktur komunitas, tidak sebanding dengan jumlahnya. Berang-berang laut memakan bulu babi; di tempat berang-berang diburu habis, bulu babi memakan habis hutan kelp, dan banyak spesies yang berlindung di kelp pun pergi. Berang-berang air (beaver), yang bendungannya mengubah sungai menjadi kolam dan lahan basah, adalah contoh lain. Menghilangkan spesies kunci dapat mengubah ekosistem secara drastis.</p>
      <p><b>Spesies indikator</b> adalah tumbuhan atau hewan yang kehadiran, kelimpahan, kelangkaan, atau komposisi kimianya menunjukkan sesuatu tentang kualitas lingkungannya. Lumut kerak peka terhadap sulfur dioksida, sehingga ketiadaannya menunjukkan udara tercemar. Larva lalat capung dan lalat batu membutuhkan air bersih yang kaya oksigen, sehingga menemukannya di sungai menandakan kualitas air yang baik.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 14, el: 16, dist: 38 }, lit: 'soil', look: { sec: 1 }, scene: 'succ',
    fig: "Suksesi sekunder",
  },
];

const tal = (L, s) => M.tally(L.counts, M.counted(s.c));
const plotPlate = L => ({ text: `${L.name}: ${L.counts.filter(n => n).join(', ')} tumbuhan dari ${M.richness(L.counts)} spesies. ${L.counts[0] === 17 ? "Kaya tetapi tidak merata: satu spesies mendominasi." : M.richness(L.counts) === 2 ? "Merata, tetapi hanya dua spesies." : "Kaya dan merata."}`,
  facts: s => [['richness', `${M.richness(L.counts)}`], ["indeks Simpson", F(M.simpson(L.counts))], ["dihitung sejauh ini", `${M.counted(s.c)} dari 20`], ['tally', tal(L, s).slice(0, M.richness(L.counts)).join(' · ')]] });
const isl = (Ii, s) => [["spesies saat ini", `${M.onIsland(Ii, s.c)}`], ['equilibrium', `${Ii.S}`], ['turnover', `${M.turnover(Ii)} spesies per abad`]];
const sec = () => [["primer, menjadi hutan", `~${k(M.SUCC.primaryYears)} tahun atau lebih`], ["sekunder, menjadi hutan", `~${M.SUCC.secondaryYears} tahun`]];
const sc = () => M.SUCC.now || 0, tNow = s => M.succT(s.c, sc());   // the scene's own setting: primary or secondary
export const PLATES = {
  sea: { text: "Perairan terbuka: penghalang yang harus dilintasi setiap pendatang, dengan terbang, berenang, hanyut, atau terbawa.", facts: () => [] },
  mainland: { text: `Daratan utama: sumber pendatang, ${I.P} spesies dalam model ini.`, facts: () => [["kumpulan spesies", `${I.P}`]] },
  immig: { text: "Imigrasi: spesies baru yang datang. Lajunya turun saat pulau terisi, karena lebih banyak pendatang sudah ada, dan lebih tinggi untuk pulau yang dekat dengan daratan utama.", facts: () => [["pulau dekat, kosong", `${I.a.near} per abad`], ["pulau jauh, kosong", `${I.a.far} per abad`]] },
  extinct: { text: "Kepunahan: spesies yang mati di pulau. Lajunya naik seiring jumlah spesies yang ada, dan lebih tinggi pada pulau kecil, yang populasinya lebih kecil.", facts: () => [["per spesies, besar", `${I.b.large} per abad`], ["per spesies, kecil", `${I.b.small} per abad`]] },
  equil: { text: "Pada titik imigrasi sama dengan kepunahan, jumlah spesies tetap stabil sementara spesiesnya sendiri terus berganti.", facts: () => M.ISLANDS.map(Ii => [Ii.name.toLowerCase(), `${Ii.S} species`]) },
  nearIsl: { text: "Dekat dan besar: banyak pendatang dan sedikit kepunahan, sehingga menampung banyak spesies.", facts: s => isl(NEAR, s) },
  farIsl: { text: "Jauh dan kecil: sedikit pendatang dan sering terjadi kepunahan, sehingga menampung sedikit spesies.", facts: s => isl(FAR, s) },
  counter: { text: "Seorang siswa mencatat setiap tumbuhan secara berurutan. Menghitung setiap individu memberi kekayaan sekaligus kemerataan.", facts: s => [["tumbuhan yang dihitung", `${M.counted(s.c)} dari 20`]] },
  tally: { text: "Tabulasi: satu kolom per spesies. Kolom yang sama tinggi berarti komunitas yang merata; satu kolom tinggi berarti komunitas didominasi.", facts: s => M.PLOTS.list.map(L => [L.name, tal(L, s).join(' · ')]) },
  plotA: plotPlate(A), plotB: plotPlate(B), plotC: plotPlate(C),
  trays: { text: "Populasi yang sama sebelum bencana (kiri) dan setelah pulih (kanan). Bagian leher yang sempit adalah efek leher botol.", facts: () => [] },
  pop: { text: `Populasi sebelumnya: ${M.BOT_N} individu, ${M.ALLELES_BEFORE} alel dari satu gen, ditunjukkan sebagai bentuk.`, facts: () => M.BOT.counts.map((n, j) => [`allele ${'ABCDE'[j]}`, `${n}`]) },
  lost: { text: `Bencana membunuh semua kecuali ${M.SURV.length}. Siapa yang bertahan ditentukan oleh peluang, bukan oleh alel mana yang terbaik.`, facts: s => [['alive', `${M.botAlive(s.c)}`]] },
  young: { text: `Populasi tumbuh kembali menjadi ${M.BOT_N}, tetapi setiap individu baru mewarisi alel dari yang selamat: ${letters(lost)} hilang untuk selamanya.`, facts: () => [["alel sebelum", `${M.ALLELES_BEFORE}`], ["alel sesudah", `${M.ALLELES_AFTER}`], ...kept.map(j => [`allele ${'ABCDE'[j]}`, pct(M.shareAfter(j))])] },
  forest: { text: "Daun memecah jatuhnya hujan, serasah menutupi tanah, dan akar membuka saluran ke dalamnya, sehingga sebagian besar air meresap.", facts: () => [['runoff', pct(M.RAIN.runoff.forest)]] },
  cleared: { text: "Dengan pohon yang ditebang, hujan menghantam tanah gundul, menutup permukaannya, dan mengalir menuruni lereng, membawa tanah bersamanya.", facts: () => [['runoff', pct(M.RAIN.runoff.cleared)]] },
  stream: { text: "Sungai menerima limpasan: setelah pembukaan lahan, sungai banjir lebih cepat dan mengalir keruh.", facts: () => [] },
  infil: { text: "Air yang meresap ke tanah disaring dan dilepaskan perlahan ke sungai dan sumur: pengendalian banjir dan pemurnian air, jasa pengaturan.", facts: () => [["meresap, hutan", pct(1 - M.RAIN.runoff.forest)], ["meresap, dibuka", pct(1 - M.RAIN.runoff.cleared)]] },
  runoff: { text: "Limpasan di atas tanah gundul mengikis tanah lapisan atas (merah) dan membawanya ke sungai.", facts: () => [["limpasan, hutan", pct(M.RAIN.runoff.forest)], ["limpasan, dibuka", pct(M.RAIN.runoff.cleared)]] },
  optimal: { text: "Rentang optimum: kondisi tempat ikan tumbuh dan berkembang biak paling baik.", facts: () => [['range', `${T.s1}–${T.s2} °C`]] },
  stress: { text: "Zona tekanan fisiologis: ikan bertahan hidup, tetapi tumbuh dan berkembang biak lebih sedikit, sehingga jumlahnya lebih sedikit.", facts: () => [["sisi dingin", `${T.lo}–${T.s1} °C`], ["sisi hangat", `${T.s2}–${T.hi} °C`]] },
  intol: { text: "Zona intoleransi: di luar batas toleransi ikan mati.", facts: () => [['below', `${T.lo} °C`], ['above', `${T.hi} °C`]] },
  tcurve: { text: "Kelimpahan relatif terhadap suhu: dataran tinggi pada rentang optimum, turun melewati zona tekanan hingga nol pada batasnya.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ["kelimpahan relatif", pct(M.perf(t))]]; } },
  probe: { text: "Suhu yang sedang dibaca, disapukan dari dingin ke hangat dan kembali.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ['zone', M.zone(t)]]; } },
  fish: { text: `${T.fish} ikan dari satu spesies. Sebagian besar berada di rentang optimum; lebih sedikit di zona tekanan; tidak ada di luar batas.`, facts: () => [["di rentang optimum", `${M.FISH_T.filter(t => t >= T.s1 && t <= T.s2).length}`], ["di zona tekanan", `${M.FISH_T.filter(t => t < T.s1 || t > T.s2).length}`]] },
  land: { text: `Asia dan Alaska, dipotong melintang. Dasar Selat Bering hanya sekitar ${-SEA.sill} m di bawah permukaan laut hari ini.`, facts: () => [["dasar selat", `−${-SEA.sill} m`]] },
  ocean: { text: "Laut: air yang menguap darinya dan jatuh sebagai salju di daratan tersimpan di lapisan es, sehingga permukaan laut turun.", facts: s => [["permukaan laut", `${F(M.seaLevel(s.c), 0)} m`]] },
  ice: { text: "Lapisan es di daratan membesar selama periode glasial dan mencair pada interglasial hangat yang menyusul.", facts: s => [["bagian dari es glasial", pct(M.iceShare(s.c))]] },
  animals: { text: "Hewan menyeberang saat jembatan darat kering: migrasi jangka panjang yang dimungkinkan oleh perubahan alami.", facts: s => [["permukaan laut", `${F(M.seaLevel(s.c), 0)} m`], ['bridge', M.bridgeOpen(s.c) ? 'dry' : 'flooded']] },
  gen: { text: `Kedalaman paruh generasi ini, ${S.N} burung dalam kelompok ${S.bin} mm.`, facts: s => [['generation', `${M.selStage(s.c).g}`], ['mean', `${F(M.meanAt(M.selStage(s.c).g))} mm`]] },
  starve: { text: "Seleksi: pada kekeringan hanya biji keras yang tersisa, dan burung dengan paruh paling dangkal tidak dapat memecahkannya.", facts: () => [['survive', pct(M.SURVIVE)], ["rata-rata yang selamat, di atas keseluruhan", `${F(M.S_DIFF)} mm`]] },
  kids: { text: "Keturunan dari yang selamat. Kedalaman paruh sebagian dapat diwariskan, sehingga hanya bergeser sebagian jalan menuju rata-rata yang selamat.", facts: () => [['heritability', `${S.h2}`], ["pergeseran per generasi", `${F(M.RESP)} mm`]] },
  beak: { text: "Paruh seekor finch, sedalam rata-rata generasi ini.", facts: s => [['generation', `${M.selStage(s.c).g}`]] },
  rock: { text: "Batuan gundul: tanpa tanah, tanpa biji. Tempat suksesi primer dimulai.", facts: () => [] },
  soil: { text: "Tanah terbentuk dari batuan lapuk dan sisa-sisa tiap tahap. Setelah kebakaran atau banjir, tanah itu tetap ada, sehingga suksesi sekunder dimulai dengan tanah.", facts: s => [["kedalaman saat ini", `${pct(M.soilDepth(tNow(s), sc()) / M.SUCC.soil)} dari dewasa`]] },
  ...Object.fromEntries(M.GROUPS.map(G => [G.key, { text: {
    pioneers: "Spesies perintis: lumut kerak dan lumut yang menjajah batuan gundul, melapukkannya, dan memulai pembentukan tanah.",
    grasses: "Rumput dan herba: tumbuhan cepat tumbuh yang menyukai matahari dan membutuhkan sedikit tanah.",
    shrubs: "Semak: tumbuhan berkayu yang menaungi rumput hingga tersisih.",
    pines: "Pohon penyuka matahari seperti pinus: tumbuh cepat di bawah matahari penuh, tetapi anakannya sendiri tidak dapat tumbuh di bawah naungannya.",
    hardwoods: "Pohon toleran naungan seperti ek, maple, dan beech: anakannya tumbuh di bawah kanopi, sehingga bertahan sebagai hutan dewasa.",
  }[G.key], facts: s => [['abundance', pct(M.groupOn(G, tNow(s), sc()))]] }])),
  burn: { text: "Kebakaran: membunuh tumbuhan, tetapi meninggalkan tanah, biji, dan akar, sehingga komunitas tumbuh kembali melalui suksesi sekunder.", facts: () => sec() },
  curves: { text: "Total biomassa (hitam) naik sepanjang suksesi. Kekayaan spesies (biru) memuncak ketika beberapa tahap saling tumpang tindih.", facts: s => [['stage', M.stageName(tNow(s), sc())], ['biomass', pct(M.biomass(tNow(s), sc()))]] },
};

// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence, size and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 8", title: "Genom dan bioteknologi", sub: "membaca, menyalin, dan menyunting DNA",
    body: `
      <p class="lede">Pada 1970 tidak ada yang bisa membaca sebuah gen. Kini genom manusia dapat disekuens dalam sekitar sehari, dan satu basa di dalamnya dapat diubah dengan sengaja.</p>
      <p>Bab ini mengikuti alat-alat itu menurut urutan kedatangannya: enzim yang memotong DNA pada urutan pilihan, PCR untuk menyalinnya, gel untuk memilahnya, sekuensing untuk membacanya, genom utuh, dan CRISPR untuk menyuntingnya. Masing-masing dibangun di atas molekul-molekul pada bab sebelumnya: pemasangan basa, polimerase, dan pertahanan bakteri terhadap virus.</p>`,
    cam: { target: [ST.cut, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'ecoRI', look: {}, scene: 'cut',
    fig: "EcoRI memotong GAATTC",
  },
  {
    kicker: '8.1', title: "Enzim restriksi dan kloning", sub: "memotong dan menempel DNA",
    body: `
      <p class="lede">Bakteri membela diri terhadap virus dengan <b>enzim restriksi</b>, yang memotong DNA pada urutan pendek yang spesifik. Mereka melindungi DNA sendiri dengan memetilasi situs-situs itu.</p>
      <p>EcoRI, dari <i>E. coli</i>, memotong pada ${M.ECORI.site}. Situsnya adalah <b>palindrom</b>: dibaca 5′→3′, kedua untai berbunyi sama, sehingga enzim (sebuah dimer, satu bagian untuk tiap untai) memotong keduanya di antara G dan A. Potongannya bergeser, meninggalkan juntaian 5′ ${M.OVERHANG} untai tunggal pada setiap ujung. <b>Ujung lengket</b> ini berpasangan dengan ujung EcoRI lain mana pun, dan DNA ligase menyambungnya. Pada urutan acak, situs 6 basa muncul kira-kira sekali setiap 4<sup>6</sup> = ${n0(M.EXPECT_EVERY)} pb; situs 4 basa, setiap 256.</p>
      <p>Itulah dasar <b>DNA rekombinan</b> (Stanley Cohen dan Herbert Boyer, 1973). Potong sebuah gen dan vektor <b>plasmid</b> dengan enzim yang sama, campurkan dan sambung dengan ligase, lalu masukkan plasmid ke dalam bakteri (<b>transformasi</b>). Vektor membawa titik awal replikasi, gen resistansi antibiotik untuk menyeleksi sel yang menerimanya, dan gugus situs pemotongan. Pada banyak vektor, situs itu terletak di dalam <i>lacZ</i>α: plasmid dengan sisipan tidak lagi membuat β-galaktosidase, sehingga koloninya tetap putih pada X-gal, sedangkan koloni tanpa sisipan menjadi biru.</p>
      <p>Gen dari eukariota biasanya dikloning sebagai <b>cDNA</b>, disalin dari mRNA-nya oleh transkriptase balik, sehingga tidak memiliki intron dan bakteri dapat mengekspresikannya. Insulin manusia yang dibuat dalam <i>E. coli</i> disetujui pada 1982.</p>`,
    cam: { target: [ST.cut, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'rightEnd', look: {}, scene: 'cut',
    fig: "Ujung lengket",
  },
  {
    kicker: '8.2', title: "PCR", sub: "reaksi berantai polimerase",
    body: `
      <p class="lede">Kary Mullis merancang PCR pada 1983 (Hadiah Nobel, 1993). PCR menyalin satu potongan DNA, yang dipilih oleh dua primer pendek, berulang kali di dalam tabung.</p>
      <table class="data">
        <tr><th>tahap</th><th>sekitar</th><th>yang terjadi</th></tr>
        <tr><td>${M.PCR.steps[0][0]}</td><td>${M.PCR.steps[0][1]} °C</td><td>kedua untai terpisah</td></tr>
        <tr><td>${M.PCR.steps[1][0]}</td><td>${M.PCR.steps[1][1]} °C</td><td>primer berpasangan dengan setiap untai, pada kedua ujung sasaran</td></tr>
        <tr><td>${M.PCR.steps[2][0]}</td><td>${M.PCR.steps[2][1]} °C</td><td>DNA polimerase memperpanjang setiap primer</td></tr>
      </table>
      <p>Setiap siklus menggandakan sasaran: setelah n siklus terdapat 2<sup>n</sup> salinan, dan 30 siklus mengubah satu molekul menjadi 2<sup>30</sup> = ${n0(M.COPIES_30)}, sekitar satu miliar, dalam satu atau dua jam. Polimerase harus tahan pemanasan, sehingga PCR memakai <b>polimerase Taq</b> dari <i>Thermus aquaticus</i>, bakteri mata air panas. (Suhu penempelan bergantung pada primer.)</p>
      <p>PCR dipakai untuk diagnosis, forensik (menyalin DNA dari setitik darah), dan kloning. <b>PCR kuantitatif</b> mengukur berapa banyak sasaran dalam sampel dari siklus saat produk mulai muncul; <b>RT-PCR</b> lebih dulu menyalin RNA menjadi DNA, seperti pada uji virus RNA.</p>`,
    cam: { target: [ST.pcr, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'copies', look: {}, scene: 'pcr',
    fig: "Menggandakan pada setiap siklus",
  },
  {
    kicker: '8.3', title: "Elektroforesis gel", sub: "memilah DNA menurut ukuran",
    body: `
      <p class="lede">DNA bermuatan negatif di sepanjang rangka fosfatnya, sehingga dalam medan listrik ia bergerak menuju elektrode positif. Saat didorong melalui gel agarosa, potongan pendek bergerak lebih cepat daripada yang panjang.</p>
      <p>Jarak tempuh suatu fragmen berkurang kira-kira sesuai logaritma panjangnya, sehingga <b>tangga</b> ukuran yang diketahui pada satu lajur memberikan ukuran yang lain. Pita-pitanya terlihat dengan pewarna yang mengikat DNA dan berpendar di bawah sinar UV atau biru.</p>
      <p>Pada gambar, potongan hipotetis sepanjang ${n0(M.INSERT.length)} pb memiliki situs EcoRI ${M.INSERT.sites.map(n0).join(' and ')} pb dari salah satu ujung. Jika tidak dipotong, ia tampil sebagai satu pita; jika dipotong, sebagai tiga: ${M.FRAGMENTS.join(', ')} pb, yang jika dijumlahkan kembali menjadi ${n0(M.INSERT.length)}. Memetakan tempat enzim memotong disebut <b>peta restriksi</b>.</p>
      <p><b>Blot Southern</b> (Edwin Southern, 1975) memindahkan DNA dari gel ke membran dan menemukan satu urutan di antaranya dengan probe berlabel yang berpasangan dengannya; hal yang sama dengan RNA adalah blot Northern, dan dengan protein serta antibodi adalah blot Western. <b>Sidik jari DNA</b> membandingkan panjang urutan berulang yang bervariasi antarorang; laboratorium forensik kini memperbanyak pengulangan tandem pendek dengan PCR.</p>`,
    cam: { target: [ST.gel, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'gelDigest', look: {}, scene: 'gel',
    fig: "Sebuah tangga, sebuah potongan, hasil pemotongan",
  },
  {
    kicker: '8.4', title: "Sekuensing DNA", sub: "dari Sanger sampai genom manusia",
    body: `
      <p class="lede">Metode Frederick Sanger pada 1977 membuat salinan cetakan yang berhenti pada setiap posisi, lalu memilahnya menurut panjang.</p>
      <p>Reaksinya memiliki primer, DNA polimerase, empat nukleotida normal, dan sedikit masing-masing <b>dideoksinukleotida</b> (ddNTP). ddNTP tidak memiliki gugus 3′ OH tempat nukleotida berikutnya harus bergabung, sehingga di mana pun ia ditambahkan, rantai berhenti. Setiap rantai berakhir pada ddNTP dari basa yang dikehendaki cetakan di tempat itu, dan dengan rantai yang cukup, setiap panjang terbentuk.</p>
      <p>Setiap ddNTP membawa pewarna fluoresen sendiri. Kapiler memilah rantai menurut panjang, yang terpendek lebih dulu, dan detektor membaca pewarna masing-masing: warna-warna itu, secara berurutan, adalah urutannya, 5′→3′. Pada gambar, rantai-rantai itu terbaca ${M.READ}. Satu putaran membaca sekitar 700 hingga 1,000 basa.</p>
      <p>Proyek Genom Manusia memakai sekuensing Sanger dan dinyatakan selesai pada 2003, dengan sekitar 8% masih belum terbaca; urutan tanpa celah yang pertama baru muncul pada 2022. Metode <b>generasi berikutnya</b> membaca ratusan juta fragmen pendek sekaligus, dan metode <b>pembacaan panjang</b> (molekul tunggal, puluhan ribu basa) menjangkau pengulangan; hasil bacaan yang tumpang tindih disusun dengan komputer.</p>`,
    cam: { target: [ST.sanger, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'fragments', look: {}, scene: 'sanger',
    fig: "Setiap panjang, terpilah",
  },
  {
    kicker: '8.5', title: "Genom", sub: "apa yang ditunjukkan urutan",
    body: `
      <p class="lede">Genom yang sudah disekuens berukuran dari kurang dari 200,000 bp pada beberapa bakteri simbion hingga lebih dari 100 miliar pada beberapa tumbuhan. Ukuran tidak banyak menjelaskan kompleksitas.</p>
      <table class="data">
        <tr><th>organisme</th><th>genom</th><th>gen penyandi protein</th></tr>
        ${M.GENOMES.map(g => `<tr><td>${g.name === 'E. coli' ? "<i>E. coli</i>" : g.name}</td><td>${M.sizeLabel(g.bp)}</td><td>sekitar ${n0(g.genes)}</td></tr>`).join('')}
      </table>
      <p>Seekor nematoda memiliki gen sebanyak manusia, dan tanaman sawi lebih banyak lagi. Ukuran genom yang tidak sejalan dengan kompleksitas disebut <b>paradoks nilai C</b>: sebagian besar perbedaannya adalah DNA nonkode. Hanya sekitar ${Math.round(M.HUMAN.coding * 1000) / 10}% genom manusia yang menyandi protein; hampir setengahnya berasal dari <b>elemen transposabel</b>. Sisanya meliputi intron, daerah pengatur, gen untuk RNA, dan pengulangan di sentromer dan telomer.</p>
      <p>Membandingkan genom menunjukkan urutan mana yang dipertahankan evolusi, sehingga mana yang penting. Genom dua orang berbeda pada sekitar 1 basa dari setiap ${n0(M.HUMAN.snpEvery)}, kebanyakan berupa <b>polimorfisme nukleotida tunggal</b> (SNP). <b>Studi asosiasi genom lengkap</b> (GWAS) menguji ratusan ribu SNP untuk mencari yang lebih umum pada orang dengan suatu sifat atau penyakit; untuk sifat kuantitatif seperti tinggi badan, studi ini menemukan ribuan SNP, masing-masing berpengaruh kecil (7.7). <b>Transkriptomik</b> dan <b>proteomik</b> mendata setiap RNA dan protein dalam sel.</p>`,
    cam: { target: [ST.genome, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'geneCount', look: {}, scene: 'genome',
    fig: "Ukuran terhadap jumlah gen",
  },
  {
    kicker: '8.6', title: "CRISPR dan penyuntingan genom", sub: "sistem imun bakteri yang dialihfungsikan",
    body: `
      <p class="lede">Bakteri menyimpan potongan DNA virus di antara pengulangan dalam genomnya (CRISPR). Salinan RNA-nya memandu suatu nuklease, Cas9, untuk memotong virus yang cocok ketika virus itu datang lagi.</p>
      <p>Pada 2012 Jennifer Doudna dan Emmanuelle Charpentier menunjukkan bahwa Cas9 dapat diprogram dengan satu <b>RNA pemandu</b> untuk memotong DNA mana pun yang dipilih (Hadiah Nobel Kimia, 2020). ${M.CRISPR.guide} basa pada pemandu berpasangan dengan target; pemotongan juga memerlukan <b>PAM</b>, NGG, tepat setelah target pada untai yang tidak dipasangi pemandu. Cas9 memotong kedua untai ${M.CRISPR.cutFromPam} bp sebelum PAM, menghasilkan ujung tumpul.</p>
      <p>Sel kemudian memperbaiki putusan itu (6.4). <b>Penyambungan ujung nonhomolog</b> sering menambah atau menghilangkan beberapa basa; pada urutan penyandi, hal ini biasanya menggeser kerangka baca dan membuat gen tidak berfungsi, seperti pada gambar. Jika disediakan cetakan perbaikan dengan perubahan yang diinginkan, <b>perbaikan terarah homologi</b> dapat menyalinnya masuk. Varian yang lebih baru mengubah satu basa tanpa memotong kedua untai (penyuntingan basa).</p>
      <p>Penggunaannya berkisar dari mematikan gen pada organisme penelitian hingga tanaman pangan dan pengobatan. Terapi CRISPR pertama yang disetujui (2023) mengobati anemia sel sabit (6.1), bukan dengan memperbaiki mutasinya, tetapi dengan mengganggu enhancer gen <i>BCL11A</i> pada sel punca darah, sehingga hemoglobin janin aktif kembali. Penyuntingan embrio, yang perubahannya akan diwariskan, menimbulkan pertanyaan etis yang belum terselesaikan.</p>`,
    cam: { target: [ST.crispr, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'cas9', look: {}, scene: 'crispr',
    fig: "Temukan, potong, perbaiki",
  },
];

export const PLATES = {
  leftEnd: { text: "Potongan kiri setelah dipotong EcoRI. Untai bawahnya menjulur melewati untai atas: ujung menjulur beruntai tunggal.", facts: () => [['site', M.ECORI.site], ['overhang', `5′ ${M.OVERHANG}`]] },
  rightEnd: { text: "Potongan kanan. Untai atasnya diawali dengan ujung menjulur yang dapat berpasangan dengan ujung EcoRI lainnya.", facts: () => [['overhang', `5′ ${M.OVERHANG}`], ["diharapkan setiap", `${n0(M.EXPECT_EVERY)} bp`]] },
  ecoRI: { text: "EcoRI, suatu dimer: mengikat palindrom dan memotong setiap untai di antara G dan A.", facts: () => [['site', `${M.ECORI.site}, memotong G^AATTC`], ['palindrome', M.PALINDROME ? 'yes' : 'no']] },
  template: { text: "Molekul awal PCR (biru). Molekul ini tetap ada di tabung dan disalin setiap siklus.", facts: () => [["salinan setelah 30 siklus", n0(M.COPIES_30)]] },
  copies: { text: "Salinan: masing-masing memiliki satu untai yang lebih tua (tinta) dan satu untai yang dibuat pada siklus berikutnya (merah).", facts: s => { const S = M.pcrState(s.c); return [['cycle', `${S.n}`], ['copies', `${M.copies(S.n)}`]]; } },
  gelLadder: { text: "Tangga fragmen berukuran diketahui, untuk membaca ukuran fragmen lainnya.", facts: () => [["ukuran, bp", M.LADDER.join(', ')]] },
  gelUncut: { text: "Potongan yang tidak dipotong: satu pita.", facts: () => [['size', `${n0(M.INSERT.length)} bp`]] },
  gelDigest: { text: "Potongan yang dipotong dengan EcoRI: tiga pita, yang terkecil paling jauh.", facts: () => [["fragmen, bp", M.FRAGMENTS.join(', ')], ['sum', n0(M.FRAGMENTS.reduce((a, b) => a + b, 0))]] },
  primer: { text: "Primer tempat setiap rantai bermula.", facts: () => [['chains', `${M.READ.length}`]] },
  fragments: { text: "Rantai dengan berbagai panjang, masing-masing berakhir pada basa dideoksi berlabel pewarna. Setelah diurutkan, basa terakhirnya mengeja urutan.", facts: () => [['read', `5′-${M.READ}-3′`]] },
  genomeSize: { text: "Ukuran genom pada skala yang setiap garisnya sepuluh kali garis sebelumnya.", facts: () => M.GENOMES.map(g => [g.name, M.sizeLabel(g.bp)]) },
  geneCount: { text: "Gen penyandi protein, perkiraan. Ukuran dan jumlah gen tidak sejalan.", facts: () => M.GENOMES.map(g => [g.name, `~${n0(g.genes)}`]) },
  target: { text: "DNA yang akan disunting: target 20 bp yang cocok dengan pemandu, lalu PAM.", facts: () => [['target', M.TARGET], ['PAM', M.PAM]] },
  guide: { text: "20 basa RNA pemandu, berpasangan dengan untai target.", facts: () => [['length', `${M.CRISPR.guide} nt`]] },
  cas9: { text: "Cas9 yang memegang pemandu. Ia memerlukan PAM untuk mengikat, lalu memotong kedua untai.", facts: () => [['PAM', 'NGG'], ['cut', `${M.CRISPR.cutFromPam} bp sebelum PAM, tumpul`]] },
  indel: { text: "Satu pasang basa tambahan yang masuk saat ujung-ujungnya disambung: pada gen, ini pergeseran kerangka.", facts: s => [['stage', M.CR_STAGES[M.crStage(s.c)][1]]] },
};

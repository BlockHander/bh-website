// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence, size and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 8", title: "Genom dan bioteknologi", sub: "membaca, menyalin dan menyunting DNA",
    body: `
      <p class="lede">Pada 1970 tiada sesiapa dapat membaca gen. Hari ini genom manusia boleh dijujukkan dalam kira-kira sehari, dan satu bes di dalamnya boleh diubah dengan sengaja.</p>
      <p>Bab ini mengikuti alat-alat itu mengikut urutan ia muncul: enzim yang memotong DNA pada jujukan terpilih, PCR untuk menyalinnya, gel untuk mengasingkannya, penjujukan untuk membacanya, genom keseluruhan, dan CRISPR untuk menyuntingnya. Setiap satu dibina atas molekul bab terdahulu: pemasangan bes, polimerase, dan pertahanan bakteria terhadap virus.</p>`,
    cam: { target: [ST.cut, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'ecoRI', look: {}, scene: 'cut',
    fig: "EcoRI memotong GAATTC",
  },
  {
    kicker: '8.1', title: "Enzim sekatan dan pengklonan", sub: "memotong dan menampal DNA",
    body: `
      <p class="lede">Bakteria mempertahankan diri terhadap virus dengan <b>enzim sekatan</b>, yang memotong DNA pada jujukan khusus yang pendek. Ia melindungi DNAnya sendiri dengan memetilkan tapak itu.</p>
      <p>EcoRI, daripada <i>E. coli</i>, memotong pada ${M.ECORI.site}. Tapak itu ialah <b>palindrom</b>: dibaca 5′→3′, kedua-dua untai menyebut perkara yang sama, jadi enzim (dimer, satu separuh bagi setiap untai) memotong kedua-duanya antara G dan A. Potongan itu berimbang, meninggalkan setiap hujung dengan juntai 5′ ${M.OVERHANG} berantai tunggal. <b>Hujung melekit</b> ini berpasangan dengan mana-mana hujung EcoRI yang lain, dan DNA ligase mengedapnya. Dalam jujukan rawak tapak 6 bes muncul kira-kira sekali setiap 4<sup>6</sup> = ${n0(M.EXPECT_EVERY)} bp; tapak 4 bes, setiap 256.</p>
      <p>Itulah asas <b>DNA rekombinan</b> (Stanley Cohen dan Herbert Boyer, 1973). Potong gen dan vektor <b>plasmid</b> dengan enzim yang sama, campur dan ligasikan, dan masukkan plasmid ke dalam bakteria (<b>transformasi</b>). Vektor membawa asal replikasi, gen rintangan antibiotik untuk memilih sel yang menerimanya, dan gugusan tapak potongan. Dalam banyak vektor, tapak itu terletak di dalam <i>lacZ</i>α: plasmid dengan sisipan tidak lagi menghasilkan β-galaktosidase, jadi koloninya kekal putih pada X-gal manakala koloni tanpa sisipan bertukar biru.</p>
      <p>Gen daripada eukariot biasanya diklonkan sebagai <b>cDNA</b>, disalin daripada mRNAnya oleh transkriptase balik, jadi ia tiada intron dan bakteria boleh mengekspresikannya. Insulin manusia yang dibuat dalam <i>E. coli</i> diluluskan pada 1982.</p>`,
    cam: { target: [ST.cut, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'rightEnd', look: {}, scene: 'cut',
    fig: "Hujung melekit",
  },
  {
    kicker: '8.2', title: "PCR", sub: "tindak balas rantai polimerase",
    body: `
      <p class="lede">Kary Mullis mencipta PCR pada 1983 (Hadiah Nobel, 1993). Ia menyalin satu segmen DNA, dipilih oleh dua primer pendek, berulang kali dalam satu tiub.</p>
      <table class="data">
        <tr><th>langkah</th><th>kira-kira</th><th>apa yang berlaku</th></tr>
        <tr><td>${M.PCR.steps[0][0]}</td><td>${M.PCR.steps[0][1]} °C</td><td>untai berpisah</td></tr>
        <tr><td>${M.PCR.steps[1][0]}</td><td>${M.PCR.steps[1][1]} °C</td><td>satu primer berpasangan dengan setiap untai, pada kedua-dua hujung sasaran</td></tr>
        <tr><td>${M.PCR.steps[2][0]}</td><td>${M.PCR.steps[2][1]} °C</td><td>DNA polimerase memanjangkan setiap primer</td></tr>
      </table>
      <p>Setiap kitaran menggandakan sasaran: selepas n kitaran terdapat 2<sup>n</sup> salinan, dan 30 kitaran menjadikan satu molekul 2<sup>30</sup> = ${n0(M.COPIES_30)}, kira-kira satu bilion, dalam satu atau dua jam. Polimerase mesti tahan pemanasan, jadi PCR menggunakan <b>polimerase Taq</b> daripada <i>Thermus aquaticus</i>, bakteria mata air panas. (Suhu penyepuhlindapan bergantung pada primer.)</p>
      <p>PCR digunakan untuk diagnosis, forensik (menyalin DNA daripada kesan darah) dan pengklonan. <b>PCR kuantitatif</b> mengukur berapa banyak sasaran yang ada dalam sampel daripada kitaran apabila hasil muncul; <b>RT-PCR</b> mula-mula menyalin RNA menjadi DNA, seperti dalam ujian bagi virus RNA.</p>`,
    cam: { target: [ST.pcr, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'copies', look: {}, scene: 'pcr',
    fig: "Menggandakan setiap kitaran",
  },
  {
    kicker: '8.3', title: "Elektroforesis gel", sub: "mengasingkan DNA mengikut saiz",
    body: `
      <p class="lede">DNA bercas negatif di sepanjang tulang belakang fosfatnya, jadi dalam medan elektrik ia bergerak ke arah elektrod positif. Apabila ditolak melalui gel agaros, cebisan pendek menyelinap lebih laju daripada yang panjang.</p>
      <p>Jarak yang dilalui serpihan berkurang secara kasar mengikut logaritma panjangnya, jadi <b>tangga</b> saiz yang diketahui dalam satu lorong memberikan saiz yang lain. Jalur dilihat dengan pewarna yang mengikat DNA dan berpendar di bawah cahaya UV atau biru.</p>
      <p>Dalam rajah, cebisan hipotesis sepanjang ${n0(M.INSERT.length)} bp mempunyai tapak EcoRI ${M.INSERT.sites.map(n0).join(' and ')} bp dari satu hujung. Tidak dipotong, ia bergerak sebagai satu jalur; dipotong, sebagai tiga: ${M.FRAGMENTS.join(', ')} bp, apabila dijumlahkan semula menjadi ${n0(M.INSERT.length)}. Memetakan tempat enzim memotong ialah <b>peta sekatan</b>.</p>
      <p><b>Pemblotan Southern</b> (Edwin Southern, 1975) memindahkan DNA gel ke membran dan mencari satu jujukan di antaranya dengan prob berlabel yang berpasangan dengannya; perkara yang sama dengan RNA ialah pemblotan Northern, dan dengan protein dan antibodi ialah pemblotan Western. <b>Cap jari DNA</b> membandingkan panjang jujukan berulang yang berbeza antara seorang dengan seorang; makmal forensik kini mengamplifikasi ulangan tandem pendek melalui PCR.</p>`,
    cam: { target: [ST.gel, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'gelDigest', look: {}, scene: 'gel',
    fig: "Tangga, satu cebisan, satu penghadaman",
  },
  {
    kicker: '8.4', title: "Penjujukan DNA", sub: "daripada Sanger kepada genom manusia",
    body: `
      <p class="lede">Kaedah Frederick Sanger pada 1977 membuat salinan templat yang berhenti pada setiap kedudukan, kemudian mengasingkannya mengikut panjang.</p>
      <p>Tindak balas itu mempunyai primer, DNA polimerase, empat nukleotida biasa dan sedikit setiap satu <b>dideoksinukleotida</b> (ddNTP). ddNTP tiada 3′ OH yang mesti disambungkan oleh nukleotida berikutnya, jadi di mana-mana ia ditambah rantai tamat. Setiap rantai tamat dengan ddNTP bagi bes yang dikehendaki templat di situ, dan dengan rantai yang mencukupi setiap panjang terhasil.</p>
      <p>Setiap ddNTP membawa pewarna pendarnya sendiri. Kapilari mengasingkan rantai mengikut panjang, yang terpendek dahulu, dan pengesan membaca pewarna setiap satu: warna-warna itu, mengikut urutan, ialah jujukan, 5′→3′. Dalam rajah, rantai itu membaca ${M.READ}. Satu larian membaca kira-kira 700 hingga 1,000 bes.</p>
      <p>Projek Genom Manusia menggunakan penjujukan Sanger dan diisytiharkan selesai pada 2003, dengan kira-kira 8% masih tiada; jujukan tanpa jurang yang pertama muncul pada 2022. Kaedah <b>generasi seterusnya</b> membaca ratusan juta serpihan pendek serentak, dan kaedah <b>bacaan panjang</b> (molekul tunggal, puluhan ribu bes) merentasi ulangan; bacaan yang bertindih dihimpunkan oleh komputer.</p>`,
    cam: { target: [ST.sanger, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'fragments', look: {}, scene: 'sanger',
    fig: "Setiap panjang, diasingkan",
  },
  {
    kicker: '8.5', title: "Genom", sub: "apa yang ditunjukkan oleh jujukan itu",
    body: `
      <p class="lede">Genom yang telah dijujuk berjulat daripada kurang 200,000 bp dalam sesetengah bakteria simbiotik hingga lebih 100 bilion dalam sesetengah tumbuhan. Saiz tidak banyak menunjukkan kerumitan.</p>
      <table class="data">
        <tr><th>organisma</th><th>genom</th><th>gen pengekodan protein</th></tr>
        ${M.GENOMES.map(g => `<tr><td>${g.name === 'E. coli' ? "<i>E. coli</i>" : g.name}</td><td>${M.sizeLabel(g.bp)}</td><td>kira-kira ${n0(g.genes)}</td></tr>`).join('')}
      </table>
      <p>Seekor nematod mempunyai kira-kira bilangan gen yang sama dengan manusia, dan tumbuhan sawi lebih banyak. Hakikat bahawa saiz genom tidak seiring dengan kerumitan dikenali sebagai <b>paradoks nilai-C</b>: kebanyakan perbezaan ialah DNA tak mengekod. Hanya kira-kira ${Math.round(M.HUMAN.coding * 1000) / 10}% genom manusia mengekod protein; hampir separuh diwarisi daripada <b>unsur transposon</b>. Selebihnya termasuk intron, kawasan pengawalaturan, gen untuk RNA, dan jujukan berulang pada sentromer dan telomer.</p>
      <p>Membandingkan genom menunjukkan jujukan yang dipelihara oleh evolusi, dan seterusnya yang penting. Genom dua orang berbeza pada kira-kira 1 bes dalam ${n0(M.HUMAN.snpEvery)}, kebanyakannya <b>polimorfisme nukleotida tunggal</b> (SNP). <b>Kajian perkaitan seluruh genom</b> menguji beratus-ratus ribu SNP untuk mencari yang lebih lazim pada orang yang mempunyai sesuatu sifat atau penyakit; bagi sifat kuantitatif seperti ketinggian, ia menemui beribu-ribu, setiap satu berkesan kecil (7.7). <b>Transkriptomik</b> dan <b>proteomik</b> meninjau setiap RNA dan protein dalam sel.</p>`,
    cam: { target: [ST.genome, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'geneCount', look: {}, scene: 'genome',
    fig: "Saiz berbanding gen",
  },
  {
    kicker: '8.6', title: "CRISPR dan penyuntingan genom", sub: "sistem imun bakteria, digunakan semula",
    body: `
      <p class="lede">Bakteria menyimpan cebisan DNA virus di antara jujukan berulang dalam genomnya (CRISPR). Salinan RNA-nya membimbing nuklease, Cas9, memotong virus yang sepadan apabila ia kembali.</p>
      <p>Pada 2012, Jennifer Doudna dan Emmanuelle Charpentier menunjukkan bahawa Cas9 boleh diprogramkan dengan satu <b>RNA pemandu</b> untuk memotong mana-mana DNA yang dipilih (Hadiah Nobel Kimia, 2020). ${M.CRISPR.guide} bes RNA pemandu berpasangan dengan sasaran; pemotongan juga memerlukan <b>PAM</b>, NGG, tepat selepas sasaran pada untai yang tidak berpasangan dengan RNA pemandu. Cas9 memotong kedua-dua untai ${M.CRISPR.cutFromPam} bp sebelum PAM, meninggalkan hujung tumpul.</p>
      <p>Sel kemudian membaiki pemutusan itu (6.4). <b>Percantuman hujung tak homolog</b> sering menambah atau menghilangkan beberapa bes; dalam jujukan pengekodan, ini biasanya menganjak bingkai dan melumpuhkan gen, seperti dalam rajah. Jika templat pembaikan dengan perubahan yang dikehendaki disediakan, <b>pembaikan terarah homologi</b> boleh menyalinnya masuk. Varian yang lebih baharu mengubah satu bes tanpa memotong kedua-dua untai (penyuntingan bes).</p>
      <p>Kegunaannya merangkumi menyingkirkan gen dalam organisma penyelidikan hingga tanaman dan perubatan. Terapi CRISPR pertama yang diluluskan (2023) merawat penyakit sel sabit (6.1) bukan dengan membetulkan mutasi, tetapi dengan mengganggu pengukuh gen <i>BCL11A</i> dalam sel stem darah, yang menghidupkan semula hemoglobin janin. Menyunting embrio, yang perubahannya akan diwarisi, menimbulkan persoalan etika yang belum selesai.</p>`,
    cam: { target: [ST.crispr, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'cas9', look: {}, scene: 'crispr',
    fig: "Cari, potong, baiki",
  },
];

export const PLATES = {
  leftEnd: { text: "Cebisan kiri selepas EcoRI memotong. Untai bawahnya memanjang melepasi untai atas: juntaian untai tunggal.", facts: () => [['site', M.ECORI.site], ['overhang', `5′ ${M.OVERHANG}`]] },
  rightEnd: { text: "Cebisan kanan. Untai atasnya bermula dengan juntaian yang boleh berpasangan dengan mana-mana hujung EcoRI yang lain.", facts: () => [['overhang', `5′ ${M.OVERHANG}`], ["dijangka setiap", `${n0(M.EXPECT_EVERY)} bp`]] },
  ecoRI: { text: "EcoRI, suatu dimer: ia mengikat palindrom dan memotong setiap untai antara G dan A.", facts: () => [['site', `${M.ECORI.site}, potong G^AATTC`], ['palindrome', M.PALINDROME ? 'yes' : 'no']] },
  template: { text: "Molekul tempat PCR bermula (biru). Ia kekal dalam tiub, disalin setiap kitaran.", facts: () => [["salinan selepas 30 kitaran", n0(M.COPIES_30)]] },
  copies: { text: "Salinan: setiap satu mempunyai satu untai lebih lama (dakwat) dan satu yang dibuat dalam kitaran kemudian (merah).", facts: s => { const S = M.pcrState(s.c); return [['cycle', `${S.n}`], ['copies', `${M.copies(S.n)}`]]; } },
  gelLadder: { text: "Tangga cebisan bersaiz diketahui, untuk membaca yang lain.", facts: () => [["saiz, bp", M.LADDER.join(', ')]] },
  gelUncut: { text: "Cebisan tanpa dipotong: satu jalur.", facts: () => [['size', `${n0(M.INSERT.length)} bp`]] },
  gelDigest: { text: "Cebisan yang dipotong dengan EcoRI: tiga jalur, yang terkecil paling jauh.", facts: () => [["cebisan, bp", M.FRAGMENTS.join(', ')], ['sum', n0(M.FRAGMENTS.reduce((a, b) => a + b, 0))]] },
  primer: { text: "Primer tempat setiap rantai bermula.", facts: () => [['chains', `${M.READ.length}`]] },
  fragments: { text: "Rantai pelbagai panjang, setiap satu berakhir dengan bes dideoksi berlabel pewarna. Apabila diisih, bes terakhirnya mengeja jujukan.", facts: () => [['read', `5′-${M.READ}-3′`]] },
  genomeSize: { text: "Saiz genom pada skala yang setiap garis ialah sepuluh kali ganda garis sebelumnya.", facts: () => M.GENOMES.map(g => [g.name, M.sizeLabel(g.bp)]) },
  geneCount: { text: "Gen pengekodan protein, secara anggaran. Saiz dan bilangan gen tidak seiring.", facts: () => M.GENOMES.map(g => [g.name, `~${n0(g.genes)}`]) },
  target: { text: "DNA yang hendak disunting: sasaran 20 bp yang sepadan dengan RNA pemandu, kemudian PAM.", facts: () => [['target', M.TARGET], ['PAM', M.PAM]] },
  guide: { text: "20 bes RNA pemandu, berpasangan dengan untai sasaran.", facts: () => [['length', `${M.CRISPR.guide} nt`]] },
  cas9: { text: "Cas9 memegang RNA pemandu. Ia memerlukan PAM untuk mengikat, kemudian memotong kedua-dua untai.", facts: () => [['PAM', 'NGG'], ['cut', `${M.CRISPR.cutFromPam} bp sebelum PAM, tumpul`]] },
  indel: { text: "Satu pasangan bes tambahan ditambah semasa hujung dicantumkan: dalam gen, ini ialah anjakan bingkai.", facts: s => [['stage', M.CR_STAGES[M.crStage(s.c)][1]]] },
};
